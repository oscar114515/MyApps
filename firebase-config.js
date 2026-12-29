/* MyApps 共用 Firebase 設定（與「1E 班級聊天室」同一個 Firebase 專案，但用獨立節點 myapps/）。 */
window.MYAPPS_FIREBASE = {
  apiKey: "AIzaSyCO0QP8S01jrmSeTWg2_UxOwDM4jsFya0o",
  authDomain: "e-fb-a5b1d.firebaseapp.com",
  databaseURL: "https://e-fb-a5b1d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "e-fb-a5b1d",
  storageBucket: "e-fb-a5b1d.firebasestorage.app",
  messagingSenderId: "88151080220",
  appId: "1:88151080220:web:f524696c3cac1618d68ed9"
};
/* 前端讀 Firebase（ES module）的入口，實際 import 在 app.js 內（動態 import firebase 庫） */
window.MYAPPS_DB_URL = "https://e-fb-a5b1d-default-rtdb.asia-southeast1.firebasedatabase.app";
window.MYAPPS_NODE = "myapps/apps";
