/* =========================================================================
   CẤU HÌNH FIREBASE — HÒM THƯ LỜI CHÚC GỬI SHIZUKA (MỞ KHOÁ 24.12)
   ========================================================================= */

// Danh sách email Google có quyền Admin (viết chữ thường trùng khớp Firestore Rules)
window.FORSHI_ADMIN_EMAILS = [
  "ntu09082007@gmail.com",
  "thuyduy2004npt@gmail.com"
];

// Mốc mở khoá công khai: 00:00 ngày 24/12/2026 theo giờ Việt Nam (GMT+7)
window.FORSHI_UNLOCK_ISO = "2026-12-24T00:00:00+07:00";

// Thông số kết nối dự án Firebase shizuka29702
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBejmxDq-7f2EEQOYcmXbiW6rIv9FxkxuQ",
  authDomain: "shizuka29702.firebaseapp.com",
  projectId: "shizuka29702",
  storageBucket: "shizuka29702.firebasestorage.app",
  messagingSenderId: "394450242810",
  appId: "1:394450242810:web:d90ff4797f19aa5bbecd43"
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
