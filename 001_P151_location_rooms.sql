begin;

create table public."TblP151LocationRoom" (
  code text primary key check (code ~ '^[0-9]{6}$'),
  host_token uuid not null,
  guest_token uuid,
  request_id uuid,
  paired boolean not null default false,
  expires_at timestamptz not null,
  host_fix jsonb,
  guest_fix jsonb
);
alter table public."TblP151LocationRoom" enable row level security;
revoke all on public."TblP151LocationRoom" from public, anon, authenticated;

create function public."P151_LocationRoom"(
  operation text, room_code text, member_token uuid, fix jsonb default null
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  room public."TblP151LocationRoom"%rowtype;
  current_time_at_server timestamptz;
  is_host boolean;
  peer_fix jsonb;
begin
  if room_code is null or room_code !~ '^[0-9]{6}$' or member_token is null then
    return jsonb_build_object('error', 'invalid');
  end if;

  if operation = 'create' then
    delete from public."TblP151LocationRoom" where expires_at <= clock_timestamp();
    insert into public."TblP151LocationRoom" (code, host_token, expires_at)
    values (room_code, member_token, clock_timestamp() + interval '5 minutes')
    on conflict do nothing;
  end if;

  select * into room from public."TblP151LocationRoom" where code = room_code for update;
  current_time_at_server := clock_timestamp();
  if not found or room.expires_at <= current_time_at_server then
    return jsonb_build_object('error', 'ended');
  end if;
  is_host := room.host_token = member_token;

  if operation = 'create' and not is_host then
    return jsonb_build_object('error', 'unavailable');
  elsif operation = 'join' and not is_host and room.guest_token is distinct from member_token then
    if room.guest_token is not null then
      return jsonb_build_object('error', 'unavailable');
    end if;
    room.guest_token := member_token;
    room.request_id := gen_random_uuid();
  elsif not is_host and room.guest_token is distinct from member_token then
    return jsonb_build_object('error', 'ended');
  end if;

  case operation
    when 'approve' then
      if is_host and not room.paired and room.request_id::text = fix->>'requestId' then
        room.paired := true;
        room.expires_at := current_time_at_server + interval '30 minutes';
      end if;
    when 'extend' then
      if room.paired and room.expires_at - current_time_at_server <= interval '5 minutes' then
        room.expires_at := room.expires_at + interval '30 minutes';
      end if;
    when 'leave' then
      if is_host or room.paired then
        delete from public."TblP151LocationRoom" where code = room_code;
        return jsonb_build_object('error', 'ended');
      end if;
      room.guest_token := null;
      room.request_id := null;
    when 'stop' then
      if is_host then room.host_fix := null;
      else room.guest_fix := null;
      end if;
    when 'point' then
      if not room.paired
        or jsonb_typeof(fix->'lat') is distinct from 'number'
        or jsonb_typeof(fix->'lng') is distinct from 'number'
        or jsonb_typeof(fix->'accuracy') is distinct from 'number' then
        return jsonb_build_object('error', 'invalid');
      end if;
      if (fix->>'lat')::numeric not between -90 and 90
        or (fix->>'lng')::numeric not between -180 and 180
        or (fix->>'accuracy')::numeric not between 0 and 20000000 then
        return jsonb_build_object('error', 'invalid');
      end if;
      fix := jsonb_build_object('coords', jsonb_build_array(fix->'lat', fix->'lng'),
        'accuracy', fix->'accuracy', 'seen', floor(extract(epoch from current_time_at_server)*1000));
      if is_host then room.host_fix := fix;
      else room.guest_fix := fix;
      end if;
    when 'create', 'join', 'status' then null;
    else return jsonb_build_object('error', 'invalid');
  end case;

  if operation <> 'status' then
    update public."TblP151LocationRoom" r set guest_token = room.guest_token, request_id = room.request_id,
      paired = room.paired, expires_at = room.expires_at, host_fix = room.host_fix, guest_fix = room.guest_fix
      where r.code = room_code;
  end if;

  if room.paired then
    peer_fix := case when is_host then room.guest_fix else room.host_fix end;
  end if;
  return jsonb_build_object(
    'paired', room.paired,
    'pending', case when is_host and not room.paired then room.request_id end,
    'remainingMs', greatest(0, floor(extract(epoch from room.expires_at-clock_timestamp())*1000)),
    'peer', peer_fix,
    'serverTime', floor(extract(epoch from clock_timestamp())*1000)
  );
end;
$$;

revoke all on function public."P151_LocationRoom"(text,text,uuid,jsonb) from public, anon, authenticated;
grant execute on function public."P151_LocationRoom"(text,text,uuid,jsonb) to anon;

-- Enable Supabase Cron before running this migration.
select cron.schedule(
  'p151-delete-expired-location-rooms',
  '* * * * *',
  $cleanup$delete from public."TblP151LocationRoom" where expires_at <= clock_timestamp()$cleanup$
);

notify pgrst, 'reload schema';
commit;
