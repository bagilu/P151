"use strict";

// Set these to the project holding the P151 migration. Use the public anon key.
const locationServiceUrl = "https://mfljkyvdadxlrbxlboce.supabase.co";
const locationServiceAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1mbGpreXZkYWR4bHJieGxib2NlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTQwMDUsImV4cCI6MjA4MDM5MDAwNX0.Z4OeacVpO8yM1d1uOWZ6jU2Gl7wgEbhXvAFSqF5pBRs";
let onlineRoom;

async function roomRequest(room, operation, fix = null, keepalive = false) {
  const response = await fetch(locationServiceUrl + "/rest/v1/rpc/P151_LocationRoom", {
    method: "POST",
    headers: {apikey: locationServiceAnonKey, Authorization: "Bearer " + locationServiceAnonKey, "Content-Type": "application/json"},
    body: JSON.stringify({operation, room_code: room.code, member_token: room.token, fix}),
    keepalive,
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error("Room service unavailable");
  return response.json();
}

async function inviteRequest(room, operation, token = null) {
  const response = await fetch(locationServiceUrl + "/rest/v1/rpc/P151_Invite", {
    method:"POST", headers:{apikey:locationServiceAnonKey, Authorization:"Bearer "+locationServiceAnonKey,"Content-Type":"application/json"},
    body:JSON.stringify({operation,room_code:room.code,member_token:room.token,invite_token:token}),
    signal:AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error("Invite service unavailable");
  return response.json();
}

async function openOnlineRoom(role, code, invitation = null) {
  if (session) return;
  if (diagnosticsToken && !selectedTestPoint) {
    status(t("請先點選地圖上的測試位置，再進行配對。"));
    return;
  }
  if (!locationServiceUrl || !locationServiceAnonKey) {
    status(t("雙手機分享服務尚未設定。"));
    return;
  }
  if (!crypto.randomUUID) {
    status(t("請用手機瀏覽器直接開啟 HTTPS 網頁。"));
    return;
  }
  start(role, code);
  onlineRoom = {
    code, token: crypto.randomUUID(), opening: invitation ? "redeem" : role === "host" ? "create" : "join",
    invitation, autoShare:Boolean(invitation),
    nextPoll: 0, lastFix: null, needsStop: false
  };
  status(t("正在連線。"));
  void syncOnlineRoom();
}

async function syncOnlineRoom() {
  const room = onlineRoom;
  if (!room || room.busy || Date.now() < room.nextPoll) return;
  const fix = session.sharing ? localPosition : null;
  const action = room.action;
  const canSend = fix && fix !== room.lastFix && Date.now() - fix.seen < staleAfter;
  const testFix = room.testFix;
  const operation = room.opening || (room.needsStop ? "stop" : action || (testFix ? "diagnostics" : canSend ? "point" : "status"));
  const payload = operation === "point"
    ? {lat: fix.coords[0], lng: fix.coords[1], accuracy: fix.accuracy}
    : operation === "approve" ? {requestId: room.approvalId} : null;
  room.busy = true;
  try {
    const state = operation === "diagnostics"
      ? await diagnosticsRequest(diagnosticsToken, room, testFix)
      : operation === "redeem" ? await inviteRequest(room,"redeem",room.invitation)
      : await roomRequest(room, operation, payload);
    if (room !== onlineRoom) return;
    if (operation === "diagnostics" && state.error === "forbidden") {
      disableDiagnostics(t("登入已失效或權限已取消，請重新登入。"));
      return;
    }
    if (state.error) {
      closeOnlineRoom({
        unavailable: t(operation === "redeem" ? "邀請網址無效或已失效。" : "群組碼已使用或群組已有申請者。"),
        ended: t("群組不存在、已到期或對方已離開。"),
        invalid: t("群組服務拒絕了這次操作，位置分享已結束。")
      }[state.error] || t("群組服務回應異常。"));
      return;
    }
    room.opening = null;
    room.invitation = null;
    if (operation === "stop") room.needsStop = false;
    if (operation === "diagnostics" && room.testFix === testFix) {
      room.testFix = null;
      room.testActive = [testFix.lat,testFix.lng];
      previewPin?.remove();
      previewPin = null;
      elements.diagnosticsStatus.textContent = t("測試位置已送出，對方會看到「測試位置」標示。");
    }
    if (operation === action) room.action = null;
    if (operation === "point") room.lastFix = fix;
    const now = Date.now();
    session.pending = state.pending;
    session.deadline = state.paired ? now + state.remainingMs : 0;
    room.expires = now + state.remainingMs;
    const wasPaired = room.paired;
    room.paired = state.paired;
    const previousPeer = peerPosition;
    if (!state.peer) peerPosition = null;
    else if (previousPeer?.sourceTime !== state.peer.seen || previousPeer?.simulation !== state.peer.simulation) {
      peerPosition = {...state.peer, sourceTime:state.peer.seen, seen:now - (state.serverTime - state.peer.seen)};
      if (!previousPeer && !localPosition && !room.testActive && map) map.setView(peerPosition.coords, 16);
    }
    if (state.paired && !wasPaired) {
      status(t("配對完成。你可以自行開始分享位置。"));
      if (room.autoShare && !diagnosticsToken) {
        room.autoShare = false;
        toggleOnlineShare();
      }
    }
    else if (!state.paired) status(state.pending
      ? t("有人申請加入，確認是你的朋友後再核准。")
      : session.role === "host" ? t("請朋友開啟邀請網址，或輸入相同群組碼。") : t("已申請加入，等待群組建立者確認。"));
    else if (operation === "extend") status(t("群組到期時間已同步。"));
    else if (operation === "stop") status(t("已停止分享位置。"));
    else if (room.offline) status(t("連線已恢復。"));
    room.offline = false;
  } catch {
    if (room === onlineRoom) {
      room.offline = true;
      status(room.needsStop ? t("已停止取得定位，正在重試通知對方。") : t("連線暫時中斷，正在重試。"));
      if (room.opening && Date.now() - session.created > 30000) closeOnlineRoom(t("暫時無法連上群組服務。"));
    }
  } finally {
    room.busy = false;
    room.nextPoll = Date.now() + (room.needsStop && operation !== "stop" ? 0 : 2500);
    if (room === onlineRoom) render();
  }
}

function toggleOnlineShare() {
  if (!session.deadline || Date.now() >= session.deadline) return;
  if (session.sharing) {
    stopOnlineShare();
  } else {
    if (onlineRoom.needsStop) return;
    if (!window.isSecureContext || !navigator.geolocation) {
      status(t("請在支援定位的手機瀏覽器開啟此頁。"));
      return;
    }
    session.sharing = true;
    watchLocation();
  }
  void syncOnlineRoom();
  render();
}

function stopOnlineShare() {
  stopLocation();
  session.sharing = false;
  onlineRoom.lastFix = null;
  onlineRoom.testFix = null;
  onlineRoom.testActive = null;
  onlineRoom.needsStop = true;
  onlineRoom.nextPoll = 0;
  status(t("已停止取得定位，正在通知對方。"));
  elements.diagnosticsStatus.textContent = diagnosticsToken ? t("定位診斷已啟用。") : "";
  void syncOnlineRoom();
  render();
}

function closeOnlineRoom(message, notify = false) {
  const room = onlineRoom;
  onlineRoom = null;
  resetDiagnosticsSelection();
  if (diagnosticsToken) elements.diagnosticsStatus.textContent = t("定位診斷已啟用。");
  if (notify && room) void roomRequest(room, "leave", null, true).catch(() => {});
  end(message);
}
