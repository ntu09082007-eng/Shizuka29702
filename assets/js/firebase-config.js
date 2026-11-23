/* =========================================================================
   CẤU HÌNH FIREBASE CHO TÍNH NĂNG HÒM THƯ LỜI CHÚC GỬI SHIZUKA
   ========================================================================= */

// Danh sách các email Google có quyền Admin (trùng khớp với danh sách trong Firestore Rules)
window.FORSHI_ADMIN_EMAILS = [
  "ntu09082007@gmail.com",
  "thuyduy2004npt@gmail.com"
];

// Thông số kết nối dự án Firebase forshi-ea4f8
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBvMUe7llwKu_bkqPb9gnxITSjMF_wHQP4",
  authDomain: "forshi-ea4f8.firebaseapp.com",
  projectId: "forshi-ea4f8",
  storageBucket: "forshi-ea4f8.firebasestorage.app",
  messagingSenderId: "95054072089",
  appId: "1:95054072089:web:ce2c216c5f3f09a6fd9d88",
  measurementId: "G-X7LCCNPHPX"
};

window.forshiAuth = null;
window.forshiFirestore = null;
window.forshiFirebaseReady = false;

(function initForshiFirebase() {
  const isConfigured =
    typeof firebase !== "undefined" &&
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.startsWith("DAN_");

  if (!isConfigured) {
    console.warn("Firebase chưa được điền cấu hình trong assets/js/firebase-config.js");
    return;
  }

  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    window.forshiAuth = firebase.auth();
    window.forshiFirestore = firebase.firestore();
    window.forshiFirebaseReady = true;
  } catch (err) {
    console.error("Lỗi khởi tạo Firebase:", err);
  }
})();
