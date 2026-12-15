"use strict";

const roomTranslations = {
  "語言": {
    "en": "Language",
    "ja": "言語"
  },
  "首頁": {
    "en": "Home",
    "ja": "ホーム"
  },
  "我在這裡": {
    "en": "I'm Here",
    "ja": "ここにいるよ"
  },
  "我在這裡，你呢？": {
    "en": "I'm here. Where are you?",
    "ja": "ここにいるよ。そっちは？"
  },
  "和朋友輸入同一組六位數，雙方同意後，就能在地圖上看見彼此。": {
    "en": "Enter the same six-digit code. Once both of you start sharing, you can see each other on the map.",
    "ja": "同じ6桁のコードを入力し、双方が共有を開始すると、お互いの位置が地図に表示されます。"
  },
  "六位數群組碼": {
    "en": "Six-digit group code",
    "ja": "6桁のグループコード"
  },
  "建立群組": {
    "en": "Create group",
    "ja": "グループを作成"
  },
  "申請加入": {
    "en": "Request to join",
    "ja": "参加を申請"
  },
  "群組建立者核准後，兩人各自按「開始分享位置」。請先用其他方式向朋友確認群組碼。": {
    "en": "After the host approves, each person selects Start sharing location. Confirm the group code with your friend separately.",
    "ja": "作成者の承認後、各自で「位置情報の共有を開始」を選んでください。グループコードは事前に相手と確認してください。"
  },
  "群組": {
    "en": "Group",
    "ja": "グループ"
  },
  "群組剩餘時間": {
    "en": "Time remaining in group",
    "ja": "グループの残り時間"
  },
  "確認加入": {
    "en": "Approve request",
    "ja": "参加を承認"
  },
  "開始分享位置": {
    "en": "Start sharing location",
    "ja": "位置情報の共有を開始"
  },
  "分享測試位置": {
    "en": "Share test location",
    "ja": "テスト位置を共有"
  },
  "離開群組": {
    "en": "Leave group",
    "ja": "退出"
  },
  "群組即將到期，要延長嗎？": {
    "en": "This group is about to expire. Extend it?",
    "ja": "まもなくグループが終了します。延長しますか？"
  },
  "延長 30 分鐘": {
    "en": "Extend by 30 minutes",
    "ja": "30分延長"
  },
  "兩人位置地圖": {
    "en": "Map of both locations",
    "ja": "2人の位置を表示する地図"
  },
  "地圖載入中": {
    "en": "Loading map",
    "ja": "地図を読み込み中"
  },
  "我": {
    "en": "Me",
    "ja": "自分"
  },
  "對方": {
    "en": "Other person",
    "ja": "相手"
  },
  "慈濟大學｜經營管理學系": {
    "en": "Tzu Chi University · Department of Business Management",
    "ja": "慈済大学 · 経営管理学科"
  },
  "好玩實驗室": {
    "en": "SBI Lab",
    "ja": "SBI Lab"
  },
  "位置與地圖資料": {
    "en": "Location and map data",
    "ja": "位置情報と地図データ"
  },
  "開始分享後，位置只提供給完成配對的對方。使用地圖時，瀏覽器會向 OpenStreetMap 載入圖磚。": {
    "en": "Once you start sharing, only the paired person receives your location. Your browser loads map tiles from OpenStreetMap.",
    "ja": "共有を開始すると、位置情報はペアになった相手にのみ送られます。地図タイルはブラウザーがOpenStreetMapから読み込みます。"
  },
  "定位診斷(管理權限)": {
    "en": "Location diagnostics (admin only)",
    "ja": "位置診断（管理者のみ）"
  },
  "P130 電子郵件": {
    "en": "P130 email",
    "ja": "P130メールアドレス"
  },
  "P130 密碼": {
    "en": "P130 password",
    "ja": "P130パスワード"
  },
  "顯示密碼": {
    "en": "Show password",
    "ja": "パスワードを表示"
  },
  "隱藏密碼": {
    "en": "Hide password",
    "ja": "パスワードを非表示"
  },
  "登入": {
    "en": "Sign in",
    "ja": "ログイン"
  },
  "登出定位診斷": {
    "en": "Sign out of diagnostics",
    "ja": "位置診断からログアウト"
  },
  "正在取得手機位置。請允許此頁使用定位。": {
    "en": "Getting your location. Allow this site to access it.",
    "ja": "現在地を取得しています。このサイトへの位置情報のアクセスを許可してください。"
  },
  "已取得手機位置。": {
    "en": "Location acquired.",
    "ja": "現在地を取得しました。"
  },
  "定位權限未開啟。請在手機瀏覽器的網站設定允許位置，再試一次。": {
    "en": "Location permission is off. Allow location access in your browser's site settings and try again.",
    "ja": "位置情報へのアクセスが許可されていません。ブラウザーのサイト設定で許可してから、もう一度お試しください。"
  },
  "定位逾時，仍在等待更新。": {
    "en": "Location request timed out. Still waiting for an update.",
    "ja": "位置情報の取得がタイムアウトしました。更新を待っています。"
  },
  "暫時無法取得位置，請移到開闊處。": {
    "en": "Location is temporarily unavailable. Try moving to an open area.",
    "ja": "現在地を取得できません。見通しのよい場所へ移動してください。"
  },
  "地圖目前無法載入，請重新整理。": {
    "en": "The map could not be loaded. Refresh the page.",
    "ja": "地図を読み込めませんでした。ページを再読み込みしてください。"
  },
  "我 · 分享測試位置中": {
    "en": "Me · Sharing a test location",
    "ja": "自分 · テスト位置を共有中"
  },
  "定位誤差約 {accuracy} 公尺 · {age} 秒前更新": {
    "en": "Accuracy about {accuracy} m · Updated {age} s ago",
    "ja": "精度 約{accuracy} m · {age}秒前に更新"
  },
  "位置已過期": {
    "en": "Location is out of date",
    "ja": "位置情報が古くなっています"
  },
  "停止分享": {
    "en": "Stop sharing",
    "ja": "共有を停止"
  },
  "最後位置相距 {meters} 公尺": {
    "en": "Last known distance: {meters} m",
    "ja": "最後に確認した距離：{meters} m"
  },
  "相距 {meters} 公尺": {
    "en": "Distance: {meters} m",
    "ja": "距離：{meters} m"
  },
  "對方 · 測試位置": {
    "en": "Other person · Test location",
    "ja": "相手 · テスト位置"
  },
  "對方 {age} 秒前更新": {
    "en": "Other person · Updated {age} s ago",
    "ja": "相手 · {age}秒前に更新"
  },
  "對方（測試位置）": {
    "en": "Other person (test location)",
    "ja": "相手（テスト位置）"
  },
  "已離開群組。": {
    "en": "You left the group.",
    "ja": "グループから退出しました。"
  },
  "群組已到期。": {
    "en": "The group has expired.",
    "ja": "グループが終了しました。"
  },
  "請先點選地圖上的測試位置，再進行配對。": {
    "en": "Choose a test location on the map before pairing.",
    "ja": "ペアリングの前に地図でテスト位置を選んでください。"
  },
  "雙手機分享服務尚未設定。": {
    "en": "The location-sharing service has not been configured.",
    "ja": "位置情報共有サービスはまだ設定されていません。"
  },
  "請用手機瀏覽器直接開啟 HTTPS 網頁。": {
    "en": "Open this HTTPS page directly in your mobile browser.",
    "ja": "スマートフォンのブラウザーでこのHTTPSページを直接開いてください。"
  },
  "正在連線。": {
    "en": "Connecting.",
    "ja": "接続中です。"
  },
  "登入已失效或權限已取消，請重新登入。": {
    "en": "Your session expired or your permission was revoked. Sign in again.",
    "ja": "ログインの有効期限が切れたか、権限が解除されました。再度ログインしてください。"
  },
  "群組碼已使用或群組已有申請者。": {
    "en": "The code is in use or someone already requested to join.",
    "ja": "このコードは使用中か、すでに参加申請があります。"
  },
  "群組不存在、已到期或對方已離開。": {
    "en": "The group is unavailable, has expired, or the other person left.",
    "ja": "グループが見つからないか、利用時間が終了したか、相手が退出しました。"
  },
  "群組服務拒絕了這次操作，位置分享已結束。": {
    "en": "The group service rejected the request. Location sharing has ended.",
    "ja": "操作が拒否されたため、位置情報の共有を終了しました。"
  },
  "群組服務回應異常。": {
    "en": "The group service returned an unexpected response.",
    "ja": "グループサービスから予期しない応答がありました。"
  },
  "測試位置已送出，對方會看到「測試位置」標示。": {
    "en": "Test location sent. The other person will see it labeled as a test location.",
    "ja": "テスト位置を送信しました。相手の地図にはテスト位置と表示されます。"
  },
  "配對完成。你可以自行開始分享位置。": {
    "en": "Paired. You can now choose to share your location.",
    "ja": "ペアリングが完了しました。位置情報を共有できます。"
  },
  "有人申請加入，確認是你的朋友後再核准。": {
    "en": "Someone requested to join. Approve after confirming it's your friend.",
    "ja": "参加申請が届きました。相手を確認してから承認してください。"
  },
  "請朋友輸入相同群組碼並申請加入。": {
    "en": "Ask your friend to enter the same group code and request to join.",
    "ja": "相手に同じグループコードを入力し、参加を申請してもらってください。"
  },
  "已申請加入，等待群組建立者確認。": {
    "en": "Request sent. Waiting for the host to approve.",
    "ja": "参加を申請しました。作成者の承認を待っています。"
  },
  "群組到期時間已同步。": {
    "en": "The group's expiry time has been updated.",
    "ja": "グループの終了時刻を更新しました。"
  },
  "已停止分享位置。": {
    "en": "Location sharing stopped.",
    "ja": "位置情報の共有を停止しました。"
  },
  "連線已恢復。": {
    "en": "Connection restored.",
    "ja": "接続が回復しました。"
  },
  "已停止取得定位，正在重試通知對方。": {
    "en": "Location updates stopped. Retrying the notification to the other person.",
    "ja": "位置情報の取得を停止しました。相手への通知を再試行しています。"
  },
  "連線暫時中斷，正在重試。": {
    "en": "Connection interrupted. Retrying.",
    "ja": "接続が一時的に切れました。再接続しています。"
  },
  "暫時無法連上群組服務。": {
    "en": "The group service is temporarily unavailable.",
    "ja": "グループサービスに接続できませんでした。"
  },
  "請在支援定位的手機瀏覽器開啟此頁。": {
    "en": "Open this page in a mobile browser that supports location access.",
    "ja": "位置情報に対応したスマートフォンのブラウザーで開いてください。"
  },
  "已停止取得定位，正在通知對方。": {
    "en": "Location updates stopped. Notifying the other person.",
    "ja": "位置情報の取得を停止しました。相手に通知しています。"
  },
  "定位診斷已啟用。": {
    "en": "Location diagnostics enabled.",
    "ja": "位置診断を有効にしました。"
  },
  "請先離開群組或結束目前的定位測試，再登入選點。": {
    "en": "Leave the group before signing in and choosing a test point.",
    "ja": "ログインしてテスト位置を選ぶには、先にグループから退出してください。"
  },
  "正在驗證 P130 帳號。": {
    "en": "Verifying your P130 account.",
    "ja": "P130アカウントを確認しています。"
  },
  "登入失敗，請檢查 P130 帳號與密碼。": {
    "en": "Sign-in failed. Check your P130 email and password.",
    "ja": "ログインできませんでした。P130のメールアドレスとパスワードを確認してください。"
  },
  "此帳號沒有定位診斷權限。": {
    "en": "This account lacks access to location diagnostics.",
    "ja": "このアカウントには位置診断の利用権限がありません。"
  },
  "暫時無法連線，請稍後再試。": {
    "en": "Unable to connect. Try again shortly.",
    "ja": "接続できません。しばらくしてから再試行してください。"
  },
  "已選測試點 {lat}，{lng}": {
    "en": "Selected test point: {lat}, {lng}",
    "ja": "選択したテスト位置：{lat}、{lng}"
  },
  "請先點選地圖上的測試位置，再建立群組或申請加入。": {
    "en": "Choose a test location on the map before creating or joining a group.",
    "ja": "グループの作成や参加申請の前に、地図でテスト位置を選んでください。"
  },
  "配對完成，可在群組按「分享測試位置」。": {
    "en": "Paired. You can now select Share test location in the group.",
    "ja": "ペアリングが完了しました。グループ内で「テスト位置を共有」を選べます。"
  },
  "已鎖定測試點，等待雙人配對。": {
    "en": "Test point locked. Waiting for pairing.",
    "ja": "テスト位置を確定しました。ペアリングを待っています。"
  },
  "先點選地圖上的測試位置，再建立群組或申請加入。": {
    "en": "Choose a test point on the map, then create or join a group.",
    "ja": "地図でテスト位置を選んでから、グループを作成するか参加を申請してください。"
  },
  "已登出定位診斷。": {
    "en": "Signed out of location diagnostics.",
    "ja": "位置診断からログアウトしました。"
  },
  "正在分享測試位置。": {
    "en": "Sending test location.",
    "ja": "テスト位置を送信しています。"
  },
  "目前在群組內。離開後才能切換語言。": {
    "en": "Leave the group before switching languages.",
    "ja": "言語を変更する前にグループから退出してください。"
  },
  "兩位朋友在車站廣場會合": {
    "en": "Two friends meeting in a station plaza",
    "ja": "駅前広場で待ち合わせる二人"
  }
};

Object.assign(roomTranslations, {
  "邀請朋友": {
    "en": "Invite a friend",
    "ja": "友達を招待"
  },
  "複製邀請網址": {
    "en": "Copy invite link",
    "ja": "招待リンクをコピー"
  },
  "傳送邀請": {
    "en": "Share invite",
    "ja": "招待を送る"
  },
  "邀請網址已複製。": {
    "en": "Invite link copied.",
    "ja": "招待リンクをコピーしました。"
  },
  "無法取得邀請網址，請重試。": {
    "en": "Could not get an invite link. Try again.",
    "ja": "招待リンクを取得できません。再試行してください。"
  },
  "你收到即時位置分享邀請。加入後，你的位置將與群組建立者分享，預設30分鐘，可隨時停止。": {
    "en": "You have received a live location sharing invitation. Joining shares your location with the host for 30 minutes by default. You can stop at any time.",
    "ja": "現在地の共有に招待されました。参加すると作成者に原則30分間位置情報を共有します。いつでも停止できます。"
  },
  "同意分享位置並加入": {
    "en": "Agree and join",
    "ja": "位置情報の共有に同意して参加"
  },
  "取消邀請": {
    "en": "Cancel invitation",
    "ja": "招待をキャンセル"
  },
  "邀請網址無效或已失效。": {
    "en": "This invite is invalid or expired.",
    "ja": "招待リンクが無効か期限切れです。"
  },
  "建立群組後可傳送邀請網址，朋友只需確認分享即可加入。也可手動輸入六位數群組碼。": {
    "en": "Create a group and send an invite link. Your friend only needs to confirm sharing. You can also enter a six-digit code manually.",
    "ja": "グループを作成して招待リンクを送信できます。相手は共有に同意するだけで参加できます。6桁のコードでも参加できます。"
  },
  "請加入我的位置分享群組（點開後可選擇分享即時位置，預設30分鐘）。": {
    "en": "Join my location sharing group (open to choose to share your live location for 30 minutes by default).",
    "ja": "位置情報共有グループへの招待です（リンクを開き、原則30分間の現在地共有に同意できます）。"
  },
  "請朋友開啟邀請網址，或輸入相同群組碼。": {
    "en": "Ask your friend to open the invite or enter the same group code.",
    "ja": "相手に招待リンクを開くか、同じコードを入力してもらってください。"
  }
});

Object.assign(roomTranslations, {
  "此瀏覽器不支援防休眠。": {en:"This browser cannot keep the screen awake.", ja:"このブラウザーは画面スリープ防止に対応していません。"},
  "螢幕保持喚醒": {en:"Screen stays awake", ja:"画面スリープ防止中"},
  "螢幕喚醒鎖已解除。": {en:"Screen wake lock released.", ja:"画面スリープ防止が解除されました。"},
  "無法保持螢幕喚醒。": {en:"Unable to keep the screen awake.", ja:"画面スリープを防止できません。"}
});

const supportedLanguages = new Set(["zh-Hant", "en", "ja"]);
const languageStorageKey = "p151-language";
let pageLanguage = "zh-Hant";

function t(source, values = {}) {
  const localized = roomTranslations[source]?.[pageLanguage] ?? source;
  return localized.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}

function initializeLanguage({live = false, onChange} = {}) {
  const selector = document.getElementById("language");
  const url = new URL(location.href);
  let saved;
  try { saved = localStorage.getItem(languageStorageKey); } catch {}
  const requested = url.searchParams.get("lang");
  const initial = supportedLanguages.has(requested) ? requested
    : supportedLanguages.has(saved) ? saved : "zh-Hant";
  const localized = [
    ...Array.from(document.querySelectorAll("[data-i18n]"), node => [node, "textContent", node.textContent]),
    ...Array.from(document.querySelectorAll("[data-i18n-aria]"), node => [node, "aria-label", node.getAttribute("aria-label")]),
    ...Array.from(document.querySelectorAll("[data-i18n-alt]"), node => [node, "alt", node.getAttribute("alt")])
  ];
  function apply(lang) {
    pageLanguage = lang;
    document.documentElement.lang = lang;
    document.title = "P151 · " + t("我在這裡");
    selector.value = lang;
    for (const [node, key, value] of localized) {
      if (key === "textContent") node.textContent = t(value);
      else node.setAttribute(key, t(value));
    }
    for (const link of document.querySelectorAll("[data-language-link]")) {
      const target = new URL(link.href, location.href);
      target.searchParams.set("lang", lang);
      link.href = target.href;
    }
    onChange?.(lang);
  }
  apply(initial);
  selector.addEventListener("change", () => {
    if (selector.disabled || !supportedLanguages.has(selector.value)) return;
    const lang = selector.value;
    try { localStorage.setItem(languageStorageKey, lang); } catch {}
    url.searchParams.set("lang", lang);
    if (live) {
      history.replaceState(null, "", url);
      apply(lang);
    } else {
      location.replace(url);
    }
  });
}
