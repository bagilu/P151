"use strict";

let diagnosticsToken;
let selectedTestPoint;
let previewPin;

async function diagnosticsRequest(token, room = null, fix = null) {
  const response = await fetch(locationServiceUrl + "/rest/v1/rpc/P151_LocationDiagnostics", {
    method: "POST",
    headers: {
      apikey: locationServiceAnonKey,
      Authorization: "Bearer " + token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(room ? {room_code: room.code, member_token: room.token, fix} : {}),
    signal: AbortSignal.timeout(8000)
  });
  if (response.status === 401 || response.status === 403) return {error:"forbidden"};
  if (!response.ok) throw new Error("Diagnostics unavailable");
  return response.json();
}

elements.diagnosticsLogin.addEventListener("submit", async event => {
  event.preventDefault();
  const password = elements.diagnosticsPassword.value;
  elements.diagnosticsPassword.value = "";
  elements.diagnosticsLoginButton.disabled = true;
  elements.diagnosticsStatus.textContent = "正在驗證 P130 帳號。";
  try {
    const response = await fetch(locationServiceUrl + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: {apikey: locationServiceAnonKey, "Content-Type": "application/json"},
      body: JSON.stringify({email: elements.diagnosticsEmail.value.trim(), password}),
      signal: AbortSignal.timeout(8000)
    });
    const data = await response.json();
    if (!response.ok || !data.access_token) {
      elements.diagnosticsStatus.textContent = "登入失敗，請檢查 P130 帳號與密碼。";
      return;
    }
    const permission = await diagnosticsRequest(data.access_token);
    if (!permission.allowed) {
      elements.diagnosticsStatus.textContent = "此帳號沒有定位診斷權限。";
      return;
    }
    diagnosticsToken = data.access_token;
    elements.diagnosticsStatus.textContent = "定位診斷已啟用。";
  } catch {
    elements.diagnosticsStatus.textContent = "暫時無法連線，請稍後再試。";
  } finally {
    elements.diagnosticsLoginButton.disabled = false;
    renderDiagnostics();
  }
});

function resetDiagnosticsSelection() {
  selectedTestPoint = null;
  previewPin?.remove();
  previewPin = null;
  elements.diagnosticsCoordinates.textContent = "";
}

function renderDiagnostics() {
  const paired = Boolean(onlineRoom?.paired);
  const enabled = Boolean(diagnosticsToken);
  elements.diagnosticsLogin.hidden = enabled;
  elements.diagnosticsTools.hidden = !enabled;
  elements.diagnosticsHint.textContent = paired
    ? "點選地圖預覽測試點，再按「分享測試位置」。"
    : "完成雙人配對後，可在地圖上選擇測試點。";
  elements.diagnosticsShare.disabled = !paired || !selectedTestPoint || onlineRoom.needsStop
    || Boolean(onlineRoom.testFix) || !session.deadline || Date.now() >= session.deadline;
}

function disableDiagnostics(message) {
  if (onlineRoom && (onlineRoom.testFix || onlineRoom.testActive)) {
    onlineRoom.testFix = null;
    stopOnlineShare();
  }
  diagnosticsToken = null;
  resetDiagnosticsSelection();
  elements.diagnosticsStatus.textContent = message;
  renderDiagnostics();
}

elements.diagnosticsLogout.onclick = () => disableDiagnostics("已登出定位診斷。");
map?.on("click", event => {
  if (!diagnosticsToken || !onlineRoom?.paired || !elements.diagnostics.open) return;
  const {lat, lng} = event.latlng.wrap();
  if (lat < -90 || lat > 90) return;
  selectedTestPoint = {lat:Number(lat.toFixed(6)), lng:Number(lng.toFixed(6))};
  previewPin?.remove();
  previewPin = L.circleMarker([selectedTestPoint.lat,selectedTestPoint.lng], {
    radius:10, color:"#624198", weight:3, fill:false, interactive:false
  }).addTo(map);
  elements.diagnosticsCoordinates.textContent = selectedTestPoint.lat + "，" + selectedTestPoint.lng;
  renderDiagnostics();
});

elements.diagnosticsShare.onclick = () => {
  if (elements.diagnosticsShare.disabled) return;
  stopLocation();
  session.sharing = true;
  onlineRoom.lastFix = null;
  onlineRoom.testFix = selectedTestPoint;
  onlineRoom.nextPoll = 0;
  elements.diagnosticsStatus.textContent = "正在分享測試位置。";
  void syncOnlineRoom();
  render();
};
