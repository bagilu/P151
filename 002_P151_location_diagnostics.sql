create function public."P151_LocationDiagnostics"(
  room_code text default null, member_token uuid default null, fix jsonb default null
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  room public."TblP151LocationRoom"%rowtype;
  observed_at timestamptz;
  point jsonb;
begin
  if not exists (
    select 1
    from auth.users u
    join public."TblP130UserProfile" p on p."AuthUserID" = u.id
    where u.id = auth.uid()
      and lower(u.email) = 'bagilu@gmail.com'
      and u.email_confirmed_at is not null
  ) then
    return jsonb_build_object('error', 'forbidden');
  end if;

  if room_code is null and member_token is null and fix is null then
    return jsonb_build_object('allowed', true);
  end if;

  if member_token is null
    or jsonb_typeof(fix->'lat') is distinct from 'number'
    or jsonb_typeof(fix->'lng') is distinct from 'number' then
    return jsonb_build_object('error', 'invalid');
  end if;
  if (fix->>'lat')::numeric not between -90 and 90
    or (fix->>'lng')::numeric not between -180 and 180 then
    return jsonb_build_object('error', 'invalid');
  end if;

  select * into room from public."TblP151LocationRoom"
  where code = room_code and (host_token = member_token or guest_token = member_token)
  for update;
  observed_at := clock_timestamp();
  if not found or not room.paired or room.expires_at <= observed_at then
    return jsonb_build_object('error', 'ended');
  end if;

  point := jsonb_build_object(
    'coords', jsonb_build_array(fix->'lat', fix->'lng'),
    'accuracy', 0,
    'seen', floor(extract(epoch from observed_at)*1000),
    'simulation', true
  );
  if room.host_token = member_token then
    update public."TblP151LocationRoom" set host_fix = point where code = room_code;
  else
    update public."TblP151LocationRoom" set guest_fix = point where code = room_code;
  end if;
  return public."P151_LocationRoom"('status', room_code, member_token);
end;
$$;

revoke all on function public."P151_LocationDiagnostics"(text,uuid,jsonb) from public, anon, authenticated;
grant execute on function public."P151_LocationDiagnostics"(text,uuid,jsonb) to authenticated;
notify pgrst, 'reload schema';
