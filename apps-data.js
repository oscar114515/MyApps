/* 与 apps.json 同步的内嵌数据：双击 index.html 直接打开（file://）时使用。
   修改 apps.json 后记得同步这里；部署到线上时只读 apps.json。 */
window.__APPS_FALLBACK__ = [
  {
    "id": "usbvault",
    "name": "USB 保險箱",
    "package": "com.oscar.usbvault",
    "platform": "Windows",
    "developer": "Oscar",
    "version": "0.1.0",
    "size": "682 KB",
    "rating": 5.0,
    "downloads": "0",
    "updated": "2026-12-29",
    "minSdk": "Windows 10",
    "maxSdk": "Windows 11",
    "icon": "",
    "file": "https://github.com/oscar114515/UsbVault/releases/download/v0.1.0/UsbVaultSetup.exe",
    "description": "USB 保險箱（UsbVault）—— 為 U 盤而設的檔案加密工具。\n· 用密碼把 U 盤上的檔案加密成 .uvx 密文，只有輸入密碼才能解鎖還原\n· 綠色免安裝：單一個 exe，插到任何 Windows 電腦都能用\n· 加密：AES-256-CBC + HMAC-SHA256，密碼經 PBKDF2 20 萬次迭代派生\n· 支援繁體中文 / 简体中文 / English 介面\n\n安裝：下載 UsbVaultSetup.exe 後雙擊，它會偵測你的硬碟與 U 盤讓你選擇安裝位置（可多選）。\n系統需求：64 位元 Windows 10（1607 及以上）/ Windows 11。",
    "screenshots": [],
    "versions": [
      {
        "version": "0.1.0",
        "size": "682 KB",
        "file": "https://github.com/oscar114515/UsbVault/releases/download/v0.1.0/UsbVaultSetup.exe",
        "minSdk": "Windows 10",
        "maxSdk": "Windows 11",
        "updated": "2026-12-29"
      }
    ],
    "tutorial": {
      "title": "安裝與使用教程",
      "steps": [
        "點「下載 EXE」或「複製直鏈」把安裝程式下載到電腦上",
        "雙擊 UsbVaultSetup.exe，依安裝精靈選擇要安裝的 U 盤（可多選）",
        "閱讀並同意「使用者協議」與「隱私權政策」",
        "確認安裝位置後按「確定安裝」",
        "到 U 盤根目錄雙擊 UsbVault.exe，選語言 → 設定密碼（至少 6 位，請記牢）",
        "把要保護的檔案放進 U 盤，按「上鎖」；以後輸入密碼即可「解鎖」還原"
      ]
    },
    "visible": true,
    "githubRepo": "oscar114515/UsbVault"
  }
];
window.__OS_OPTIONS__ = {
  "Android": [
    "Android 5.0",
    "Android 6.0",
    "Android 7.0",
    "Android 8.0",
    "Android 9.0",
    "Android 10",
    "Android 11",
    "Android 12",
    "Android 13",
    "Android 14",
    "Android 15",
    "Android 16"
  ],
  "Windows": [
    "Windows 7",
    "Windows 8",
    "Windows 8.1",
    "Windows 10",
    "Windows 11"
  ]
};
