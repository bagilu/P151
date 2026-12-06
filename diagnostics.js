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

function setPasswordVisibility(visible) {
  elements.diagnosticsPassword.type = visible ? "text" : "password";
  elements.togglePassword.textContent = visible ? t("隱藏密碼") : t("顯示密碼");
}
elements.togglePassword.onclick = () => setPasswordVisibility(elements.diagnosticsPassword.type === "password");

elements.diagnosticsLogin.addEventListener("submit", async event => {
  event.preventDefault();
  if (session) {
    elements.diagnosticsStatus.textContent = t("請先離開群組或結束目前的定位測試，再登入選點。");
    return;
  }
  const password = elements.diagnosticsPassword.value;
  elements.diagnosticsPassword.value = "";
  setPasswordVisibility(false);
  elements.diagnosticsLoginButton.disabled = true;
  elements.diagnosticsStatus.textContent = t("正在驗證 P130 帳號。");
  try {
    const response = await fetch(locationServiceUrl + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: {apikey: locationServiceAnonKey, "Content-Type": "application/json"},
      body: JSON.stringify({email: elements.diagnosticsEmail.value.trim(), password}),
      signal: AbortSignal.timeout(8000)
    });
    const data = await response.json();
    if (!response.ok || !data.access_token) {
      elements.diagnosticsStatus.textContent = t("登入失敗，請檢查 P130 帳號與密碼。");
      return;
    }
    const permission = await diagnosticsRequest(data.access_token);
    if (!permission.allowed) {
      elements.diagnosticsStatus.textContent = t("此帳號沒有定位診斷權限。");
      return;
    }
    if (session) {
      elements.diagnosticsStatus.textContent = t("請先離開群組或結束目前的定位測試，再登入選點。");
      return;
    }
    diagnosticsToken = data.access_token;
    elements.diagnosticsStatus.textContent = t("定位診斷已啟用。");
  } catch {
    elements.diagnosticsStatus.textContent = t("暫時無法連線，請稍後再試。");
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
  const roomNeedsPoint = enabled && !selectedTestPoint;
  elements.diagnosticsRoomHint.hidden = !enabled;
  elements.diagnosticsRoomHint.textContent = selectedTestPoint
    ? t("已選測試點 {lat}，{lng}", selectedTestPoint)
    : t("請先點選地圖上的測試位置，再建立群組或申請加入。");
  elements.hostRoom.disabled = roomNeedsPoint;
  elements.joinRoom.disabled = roomNeedsPoint;
  elements.diagnosticsHint.textContent = paired
    ? t("配對完成，可在群組按「分享測試位置」。")
    : onlineRoom ? t("已鎖定測試點，等待雙人配對。")
    : t("先點選地圖上的測試位置，再建立群組或申請加入。");
  const canShare = Boolean(enabled && paired && selectedTestPoint && !onlineRoom.testActive);
  elements.diagnosticsShare.hidden = !canShare;
  elements.diagnosticsShare.disabled = !canShare || onlineRoom.needsStop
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

elements.diagnosticsLogout.onclick = () => disableDiagnostics(t("已登出定位診斷。"));
map?.on("click", event => {
  if (!diagnosticsToken || session) return;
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
  elements.diagnosticsStatus.textContent = t("正在分享測試位置。");
  void syncOnlineRoom();
  render();
};
