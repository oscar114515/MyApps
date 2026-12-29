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
  },
  {
    "id": "example-app",
    "name": "示例应用",
    "package": "com.example.myapp",
    "platform": "Android",
    "developer": "Oscar",
    "version": "1.0.0",
    "size": "12.5 MB",
    "rating": 4.8,
    "downloads": "1,024",
    "updated": "2026-12-01",
    "minSdk": "Android 8.0",
    "maxSdk": "Android 15",
    "icon": "icons/example-app.png",
    "file": "apk/example-app-1.0.0.apk",
    "description": "这是一个示例应用，用来演示下载站的展示效果。\n\n把 apps.json 里的这一条换成你自己的应用信息即可。\n\n下载链接（file 字段）填写 GitHub Releases 的附件地址，格式：\nhttps://github.com/用户名/仓库名/releases/download/v1.0.0/包名-1.0.0.apk\n发布步骤：在 GitHub 仓库里点 Releases -> Draft a new release -> 填 Tag 和标题 -> 上传 APK 附件 -> Publish。\n\n同一个应用如果有多条适配版本，在 versions 数组里继续加；每条可以有自己的 version / size / file / minSdk / maxSdk。",
    "screenshots": [],
    "versions": [
      {
        "version": "1.0.0",
        "size": "12.5 MB",
        "file": "apk/example-app-1.0.0.apk",
        "minSdk": "Android 8.0",
        "maxSdk": "Android 15",
        "updated": "2026-12-01"
      },
      {
        "version": "0.9.0",
        "size": "11.0 MB",
        "file": "apk/example-app-0.9.0.apk",
        "minSdk": "Android 7.0",
        "maxSdk": "Android 12",
        "updated": "2026-10-15"
      }
    ],
    "tutorial": {
      "title": "安装教程",
      "steps": [
        "点击页面上的「下载 APK」，等待下载完成",
        "在通知栏或「文件管理」里找到刚下载的 .apk 文件",
        "如果系统提示「禁止安装未知来源应用」，请在设置里允许该来源",
        "点击「安装」，完成后返回桌面打开应用"
      ]
    }
  },
  {
    "id": "example-win",
    "name": "示例桌面工具",
    "package": "com.example.desktoptool",
    "platform": "Windows",
    "developer": "Oscar",
    "version": "1.0.0",
    "size": "18.2 MB",
    "rating": 4.6,
    "downloads": "256",
    "updated": "2026-11-20",
    "minSdk": "Windows 10",
    "maxSdk": "Windows 11",
    "icon": "",
    "file": "",
    "description": "Windows 平台的示例应用。\n\n同一款应用如果适配不同系统，可以在 versions 里各放一条，例如一条 Windows 10、一条 Windows 7。",
    "screenshots": [],
    "versions": [
      {
        "version": "1.0.0",
        "size": "18.2 MB",
        "file": "",
        "minSdk": "Windows 10",
        "maxSdk": "Windows 11",
        "updated": "2026-11-20"
      },
      {
        "version": "1.0.0-legacy",
        "size": "16.8 MB",
        "file": "",
        "minSdk": "Windows 7",
        "maxSdk": "Windows 8.1",
        "updated": "2026-09-05"
      }
    ]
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
