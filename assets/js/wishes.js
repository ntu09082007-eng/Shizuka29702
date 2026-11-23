/* =========================================================================
   HÒM THƯ & TƯỜNG LỜI CHÚC GỬI SHIZUKA (GOOGLE LOGIN + DUYỆT TRƯỚC + ADMIN)
   ========================================================================= */

// Tường công khai: Laptop 3x3 (9 thẻ/trang), Điện thoại 1x4 (4 thẻ/trang)
// Lời nhắn bạn đã gửi: Laptop 2 cột x 3 hàng (6 thẻ/trang), Điện thoại 2 cột x 2 hàng (4 thẻ/trang)
// Hòm thư duyệt Admin: Laptop/Tablet 2 cột x 3 hàng (6 thẻ/trang), Điện thoại 1 cột x 4 hàng (4 thẻ/trang)
function isWishDesktopViewport() {
  return window.innerWidth >= 1024;
}

function isAdminTwoColViewport() {
  return window.innerWidth >= 768;
}

function getWishesPageSize() {
  return isWishDesktopViewport() ? 9 : 4;
}

function getMyWishesPageSize() {
  return isWishDesktopViewport() ? 6 : 4;
}

function getAdminWishesPageSize() {
  return isAdminTwoColViewport() ? 6 : 4;
}

let lockedWishWallMinHeight = 0;
let lockedMyWishesMinHeight = 0;
let lockedAdminMinHeight = 0;
let lastWishWasDesktop = isWishDesktopViewport();
let lastAdminWasTwoCol = isAdminTwoColViewport();

// Bộ lọc từ khóa tiêu cực/nhạy cảm cơ bản chặn ngay từ lúc bấm gửi
const BLOCKED_KEYWORDS = [
  "địt", "đụ", "lồn", "cặc", "buồi", "đéo", "vãi lồn", "vl ", "đm", "đmm", "vcl",
  "chó đẻ", "súc vật", "ngu học", "óc chó", "rác rưởi", "chết đi", "cút đi", "con đĩ", "thằng ngu", "con ngu"
];

const NOTE_THEMES = {
  pink: {
    label: "Hồng dâu",
    card: "bg-[#FFF0F5] border-pastelPink/80",
    tape: "bg-pastelPink/70",
    accent: "text-roseDeep"
  },
  peach: {
    label: "Kem đào",
    card: "bg-[#FFF5EE] border-[#FFD3BE]",
    tape: "bg-[#FFCCB3]/80",
    accent: "text-[#C9634A]"
  },
  lavender: {
    label: "Oải hương",
    card: "bg-[#F8F2FF] border-[#DEC6FF]",
    tape: "bg-[#D9B8FF]/75",
    accent: "text-[#844EB8]"
  },
  butter: {
    label: "Vàng kem",
    card: "bg-[#FFFBE8] border-[#F4DF9B]",
    tape: "bg-[#F4DF9B]/80",
    accent: "text-[#9A711A]"
  }
};

const wishState = {
  user: null,
  isAdmin: false,
  approvedWishes: [],
  myWishes: [],
  adminWishes: [],
  adminFilter: "pending", // pending | approved | hidden | all
  adminPage: 1,
  myWishesPage: 1,
  wallPage: 1,
  selectedColor: "pink",
  editingWishId: null,
  isSubmitting: false,
  isLoading: true
};

// Chống XSS tuyệt đối cho nội dung do fan nhập
function escapeWishHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getWishTimestampMs(wish) {
  if (!wish) return 0;
  const ts = wish.updatedAt || wish.createdAt;
  if (ts && typeof ts.toMillis === "function") return ts.toMillis();
  if (ts && typeof ts.seconds === "number") return ts.seconds * 1000;
  return 0;
}

function formatWishDate(wish) {
  const ts = wish.createdAt || wish.updatedAt;
  let d = null;
  if (ts && typeof ts.toDate === "function") d = ts.toDate();
  else if (ts && typeof ts.seconds === "number") d = new Date(ts.seconds * 1000);
  if (!d) return "Vừa gửi xong";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function containsBlockedKeyword(text) {
  const normalized = ` ${String(text || "").toLowerCase().replace(/\s+/g, " ")} `;
  return BLOCKED_KEYWORDS.some((word) => normalized.includes(word.toLowerCase()));
}

function notifyWish(msg) {
  if (typeof window.showToast === "function") {
    window.showToast(msg);
  } else {
    alert(msg);
  }
}

function getFilteredAdminWishes() {
  return wishState.adminFilter === "all"
    ? wishState.adminWishes
    : wishState.adminWishes.filter((w) => w.status === wishState.adminFilter);
}

function syncDesktopAdminLock() {
  const gridEl = document.getElementById("wish-admin-grid");
  if (!gridEl) return;

  const pageSize = getAdminWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(getFilteredAdminWishes().length / pageSize));

  if (!isWishDesktopViewport() || totalPages <= 1) {
    gridEl.style.minHeight = "";
    return;
  }

  if (gridEl.children.length === pageSize && gridEl.offsetHeight > 0) {
    lockedAdminMinHeight = gridEl.offsetHeight;
  }
  if (lockedAdminMinHeight > 0) {
    gridEl.style.minHeight = `${lockedAdminMinHeight}px`;
  }
}

function syncDesktopMyWishesLock() {
  const gridEl = document.getElementById("wish-my-grid");
  if (!gridEl) return;

  const pageSize = getMyWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(wishState.myWishes.length / pageSize));

  if (!isWishDesktopViewport() || totalPages <= 1) {
    gridEl.style.minHeight = "";
    return;
  }

  if (gridEl.children.length === pageSize && gridEl.offsetHeight > 0) {
    lockedMyWishesMinHeight = gridEl.offsetHeight;
  }
  if (lockedMyWishesMinHeight > 0) {
    gridEl.style.minHeight = `${lockedMyWishesMinHeight}px`;
  }
}

function syncDesktopWishWallLock() {
  syncDesktopAdminLock();
  syncDesktopMyWishesLock();

  const gridEl = document.getElementById("wish-wall-grid");
  if (!gridEl) return;

  const pageSize = getWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(wishState.approvedWishes.length / pageSize));

  if (!isWishDesktopViewport() || totalPages <= 1) {
    gridEl.style.minHeight = "";
    return;
  }

  if (gridEl.children.length === pageSize && gridEl.offsetHeight > 0) {
    lockedWishWallMinHeight = gridEl.offsetHeight;
  }
  if (lockedWishWallMinHeight > 0) {
    gridEl.style.minHeight = `${lockedWishWallMinHeight}px`;
  }
}
window.syncDesktopWishWallLock = syncDesktopWishWallLock;

window.addEventListener("resize", () => {
  const nowDesktop = isWishDesktopViewport();
  const nowAdminTwoCol = isAdminTwoColViewport();

  if (nowDesktop !== lastWishWasDesktop) {
    lastWishWasDesktop = nowDesktop;
    lockedWishWallMinHeight = 0;
    lockedMyWishesMinHeight = 0;
    const wallGrid = document.getElementById("wish-wall-grid");
    if (wallGrid) wallGrid.style.minHeight = "";
    const myGrid = document.getElementById("wish-my-grid");
    if (myGrid) myGrid.style.minHeight = "";
    renderMyWishesPanel();
    renderPublicWall();
  }

  if (nowAdminTwoCol !== lastAdminWasTwoCol || nowDesktop !== lastWishWasDesktop) {
    lastAdminWasTwoCol = nowAdminTwoCol;
    lockedAdminMinHeight = 0;
    const adminGrid = document.getElementById("wish-admin-grid");
    if (adminGrid) adminGrid.style.minHeight = "";
    renderAdminPanel();
  }
});

// ==================== TẢI DỮ LIỆU TỪ FIRESTORE ====================
async function loadWishesData() {
  if (!window.forshiFirebaseReady || !window.forshiFirestore) {
    wishState.isLoading = false;
    renderWishesSection();
    return;
  }

  wishState.isLoading = true;
  renderWishesSection();

  const db = window.forshiFirestore;
  try {
    const approvedSnap = await db.collection("wishes").where("status", "==", "approved").get();
    wishState.approvedWishes = approvedSnap.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));

    if (wishState.user) {
      const mySnap = await db.collection("wishes").where("uid", "==", wishState.user.uid).get();
      wishState.myWishes = mySnap.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));
    } else {
      wishState.myWishes = [];
    }

    if (wishState.isAdmin) {
      const allSnap = await db.collection("wishes").get();
      wishState.adminWishes = allSnap.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));
    } else {
      wishState.adminWishes = [];
    }
  } catch (err) {
    console.error("Lỗi tải dữ liệu lời chúc:", err);
    notifyWish("Không thể tải lời chúc lúc này, bạn thử tải lại trang nhé!");
  } finally {
    wishState.isLoading = false;
    lockedWishWallMinHeight = 0;
    lockedMyWishesMinHeight = 0;
    lockedAdminMinHeight = 0;
    renderWishesSection();
  }
}

// ==================== ĐĂNG NHẬP / ĐĂNG XUẤT GOOGLE ====================
async function signInWithGoogleForWish() {
  if (!window.forshiAuth) {
    notifyWish("Firebase chưa được cấu hình xong!");
    return;
  }
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    await window.forshiAuth.signInWithPopup(provider);
    notifyWish("Đăng nhập Google thành công! Bạn có thể viết lời chúc gửi Shi rồi nhé 🎀");
  } catch (err) {
    if (err.code === "auth/popup-closed-by-user") return;
    if (err.code === "auth/popup-blocked") {
      try {
        await window.forshiAuth.signInWithRedirect(provider);
        return;
      } catch (redirectErr) {
        console.error("Lỗi redirect đăng nhập Google:", redirectErr);
      }
    }
    console.error("Lỗi đăng nhập Google:", err);
    notifyWish("Không mở được cửa sổ đăng nhập Google. Bạn kiểm tra xem đã bật Google trong Firebase Authentication chưa nhé!");
  }
}

async function signOutForWish() {
  if (!window.forshiAuth) return;
  try {
    wishState.editingWishId = null;
    wishState.myWishesPage = 1;
    wishState.adminPage = 1;
    await window.forshiAuth.signOut();
    notifyWish("Đã đăng xuất tài khoản Google.");
  } catch (err) {
    console.error("Lỗi đăng xuất:", err);
  }
}

// ==================== GỬI MỚI / CHỈNH SỬA / XÓA / DUYỆT ====================
async function handleWishSubmit(e) {
  e.preventDefault();
  if (!wishState.user || wishState.isSubmitting || !window.forshiFirestore) return;

  const nameInput = document.getElementById("wish-author-input");
  const msgInput = document.getElementById("wish-message-input");
  const submitBtn = document.getElementById("wish-submit-btn");
  const authorName = (nameInput?.value || "").trim();
  const message = (msgInput?.value || "").trim();

  if (!authorName) {
    notifyWish("Bạn hãy nhập tên hoặc biệt danh của mình nhé!");
    nameInput?.focus();
    return;
  }
  if (authorName.length > 40) {
    notifyWish("Tên hiển thị tối đa 40 ký tự thôi nhé!");
    return;
  }
  if (!message) {
    notifyWish("Bạn chưa viết lời chúc gửi Shizuka nè!");
    msgInput?.focus();
    return;
  }
  if (message.length > 10000) {
    notifyWish("Lời chúc tối đa 10000 ký tự nhé!");
    return;
  }
  if (containsBlockedKeyword(authorName) || containsBlockedKeyword(message)) {
    notifyWish("Lời nhắn có chứa từ ngữ chưa phù hợp. Bạn chỉnh lại nhẹ nhàng hơn gửi Shi nhé 🎀");
    return;
  }

  wishState.isSubmitting = true;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi...";
  }

  const db = window.forshiFirestore;
  const now = firebase.firestore.FieldValue.serverTimestamp();

  try {
    if (wishState.editingWishId) {
      const nextStatus = wishState.isAdmin ? "approved" : "pending";
      await db.collection("wishes").doc(wishState.editingWishId).update({
        authorName,
        message,
        noteColor: wishState.selectedColor,
        status: nextStatus,
        isEdited: true,
        updatedAt: now
      });

      wishState.editingWishId = null;
      notifyWish(
        wishState.isAdmin
          ? "Đã cập nhật lời nhắn thành công! 🎀"
          : "Đã lưu chỉnh sửa! Lời nhắn sẽ chờ duyệt lại trước khi hiện lên tường cho Shi đọc nhé 💌"
      );
    } else {
      const initialStatus = wishState.isAdmin ? "approved" : "pending";
      await db.collection("wishes").add({
        uid: wishState.user.uid,
        email: wishState.user.email || "",
        authorName,
        message,
        noteColor: wishState.selectedColor,
        status: initialStatus,
        isEdited: false,
        createdAt: now,
        updatedAt: now
      });

      wishState.myWishesPage = 1;
      wishState.adminPage = 1;
      notifyWish(
        wishState.isAdmin
          ? "Đã đăng lời chúc lên tường! 🎀"
          : "Lời nhắn của bạn đã gửi tới hòm thư, đang chờ kiểm duyệt để lên tường cho Shi đọc nhé! 💌"
      );
    }

    wishState.isSubmitting = false;
    await loadWishesData();
  } catch (err) {
    console.error("Lỗi gửi/sửa lời chúc:", err);
    wishState.isSubmitting = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = wishState.editingWishId ? "💾 Lưu & Gửi duyệt lại" : "💌 Gửi lời chúc cho Shi";
    }
    notifyWish("Có lỗi khi lưu lời nhắn, bạn kiểm tra lại mạng hoặc Firestore Rules nhé!");
  }
}

function startEditWish(wishId) {
  const target =
    wishState.myWishes.find((w) => w.id === wishId) ||
    wishState.adminWishes.find((w) => w.id === wishId);
  if (!target) return;

  wishState.editingWishId = target.id;
  wishState.selectedColor = NOTE_THEMES[target.noteColor] ? target.noteColor : "pink";
  renderComposerCard();

  const nameInput = document.getElementById("wish-author-input");
  const msgInput = document.getElementById("wish-message-input");
  const counterEl = document.getElementById("wish-char-count");
  if (nameInput) nameInput.value = target.authorName || "";
  if (msgInput) msgInput.value = target.message || "";
  if (counterEl) counterEl.textContent = `${(target.message || "").length}/10000`;

  const composerEl = document.getElementById("wish-composer-card");
  if (composerEl) {
    const y = Math.max(0, Math.round(composerEl.getBoundingClientRect().top + window.scrollY - 84));
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

function cancelEditWish() {
  wishState.editingWishId = null;
  renderComposerCard();
}

async function deleteWishById(wishId) {
  if (!window.forshiFirestore) return;
  const ok = window.confirm("Bạn có chắc muốn xóa vĩnh viễn lời chúc này không?");
  if (!ok) return;

  try {
    await window.forshiFirestore.collection("wishes").doc(wishId).delete();
    if (wishState.editingWishId === wishId) wishState.editingWishId = null;
    notifyWish("Đã xóa lời chúc.");
    await loadWishesData();
  } catch (err) {
    console.error("Lỗi xóa lời chúc:", err);
    notifyWish("Không xóa được lời chúc này.");
  }
}

async function adminChangeWishStatus(wishId, newStatus) {
  if (!wishState.isAdmin || !window.forshiFirestore) return;
  try {
    await window.forshiFirestore.collection("wishes").doc(wishId).update({
      status: newStatus,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    const labels = {
      approved: "Đã duyệt lời chúc lên tường cho Shi đọc! ✨",
      hidden: "Đã ẩn lời chúc khỏi tường công khai.",
      pending: "Đã chuyển về mục chờ duyệt."
    };
    notifyWish(labels[newStatus] || "Đã cập nhật trạng thái.");
    await loadWishesData();
  } catch (err) {
    console.error("Lỗi duyệt lời chúc:", err);
    notifyWish("Không thể cập nhật trạng thái lời chúc.");
  }
}

// ==================== RENDER GIAO DIỆN ====================
function renderWishesSection() {
  const setupNotice = document.getElementById("wish-setup-notice");
  const mainContent = document.getElementById("wish-main-content");

  if (!window.forshiFirebaseReady) {
    if (setupNotice) setupNotice.classList.remove("hidden");
    if (mainContent) mainContent.classList.add("hidden");
    return;
  }

  if (setupNotice) setupNotice.classList.add("hidden");
  if (mainContent) mainContent.classList.remove("hidden");

  renderComposerCard();
  renderAdminPanel();
  renderMyWishesPanel();
  renderPublicWall();
}

function renderComposerCard() {
  const container = document.getElementById("wish-composer-card");
  if (!container) return;

  if (!wishState.user) {
    container.innerHTML = `
      <div class="rounded-[2rem] bg-white border border-pastelPink/60 shadow-pastel p-6 sm:p-8 text-center space-y-4">
        <div class="w-14 h-14 mx-auto rounded-2xl bg-blushSoft border border-pastelPink/60 flex items-center justify-center text-2xl shadow-sm">
          💌
        </div>
        <div class="space-y-1.5 max-w-lg mx-auto">
          <h3 class="font-display text-lg sm:text-xl font-bold text-cocoa">
            Viết một mẩu thư tay gửi đến Shizuka
          </h3>
          <p class="text-xs sm:text-sm text-cocoaLight leading-relaxed">
            Đăng nhập 1 chạm bằng tài khoản Google để gửi lời chúc vào hòm thư của Shi — giúp hạn chế spam và cho phép bạn tự chỉnh sửa hoặc xóa lời nhắn của chính mình bất cứ lúc nào.
          </p>
        </div>
        <div class="pt-1">
          <button id="wish-google-login-btn" type="button"
            class="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-white hover:bg-blushSoft border-2 border-pastelPink text-cocoa font-display font-bold text-sm shadow-pastel hover:shadow-pastelHover transition-all cursor-pointer">
            <svg class="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            </svg>
            <span>Đăng nhập bằng Google để viết thư</span>
          </button>
        </div>
      </div>
    `;

    document.getElementById("wish-google-login-btn")?.addEventListener("click", signInWithGoogleForWish);
    return;
  }

  const isEditing = Boolean(wishState.editingWishId);
  const defaultName = wishState.user.displayName || "";

  const colorButtonsHTML = Object.entries(NOTE_THEMES)
    .map(([key, theme]) => {
      const selected = wishState.selectedColor === key;
      return `
        <button type="button" data-note-color="${key}"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${theme.card} ${
            selected ? "ring-2 ring-roseWarm scale-105 text-cocoa" : "opacity-75 hover:opacity-100 text-cocoaLight"
          }">
          <span class="w-2.5 h-2.5 rounded-full ${theme.tape}"></span>
          <span>${theme.label}</span>
        </button>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="rounded-[2rem] bg-white border ${isEditing ? "border-roseWarm shadow-pastelHover" : "border-pastelPink/60 shadow-pastel"} p-5 sm:p-7 space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-pastelPink/40">
        <div class="flex items-center gap-3 min-w-0">
          ${wishState.user.photoURL
            ? `<img src="${escapeWishHTML(wishState.user.photoURL)}" alt="Avatar" class="w-10 h-10 rounded-full border-2 border-pastelPink object-cover shrink-0" referrerpolicy="no-referrer" />`
            : `<div class="w-10 h-10 rounded-full bg-blushSoft border border-pastelPink flex items-center justify-center text-base shrink-0">🎀</div>`
          }
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-display font-bold text-sm text-cocoa truncate">${escapeWishHTML(wishState.user.displayName || "Fan của Shi")}</span>
              ${wishState.isAdmin
                ? `<span class="px-2.5 py-0.5 rounded-full bg-roseWarm text-white text-[10px] font-extrabold">👑 ADMIN</span>`
                : `<span class="px-2.5 py-0.5 rounded-full bg-blushSoft text-roseWarm text-[10px] font-extrabold">✨ Đã xác thực Google</span>`
              }
            </div>
            <p class="text-[11px] text-cocoaLight truncate">${escapeWishHTML(wishState.user.email || "")}</p>
          </div>
        </div>

        <button id="wish-logout-btn" type="button"
          class="px-3.5 py-1.5 rounded-xl bg-blushSoft hover:bg-pastelPink/50 text-cocoaLight hover:text-roseDeep text-xs font-bold transition-colors">
          Đăng xuất
        </button>
      </div>

      ${isEditing ? `
        <div class="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-bold text-amber-800 flex items-center justify-between gap-2">
          <span>✏️ Bạn đang chỉnh sửa lời chúc. Sau khi lưu, bài sẽ quay lại bước chờ kiểm duyệt trước khi hiển thị lại nhé!</span>
          <button id="wish-cancel-edit-btn" type="button" class="shrink-0 underline hover:text-amber-950">Hủy sửa</button>
        </div>
      ` : ""}

      <form id="wish-form" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="space-y-1.5">
            <label for="wish-author-input" class="block text-xs font-extrabold text-cocoa">
              Tên / Biệt danh bạn muốn hiện trên thư <span class="text-roseWarm">*</span>
            </label>
            <input id="wish-author-input" type="text" maxlength="40" required
              value="${escapeWishHTML(defaultName)}"
              placeholder="Ví dụ: Bé Mèo, Fan cứng nhà SGP..."
              class="w-full px-4 py-2.5 rounded-2xl bg-blush border border-pastelPink/70 text-sm font-semibold text-cocoa placeholder:text-cocoaLight/60 focus:outline-none focus:border-roseWarm focus:bg-white transition-colors" />
          </div>

          <div class="space-y-1.5">
            <span class="block text-xs font-extrabold text-cocoa">Chọn màu giấy note pastel</span>
            <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
              ${colorButtonsHTML}
            </div>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label for="wish-message-input" class="block text-xs font-extrabold text-cocoa">
              Lời chúc / Nhắn nhủ gửi đến Shizuka <span class="text-roseWarm">*</span>
            </label>
            <span id="wish-char-count" class="text-[11px] font-bold text-cocoaLight">0/10000</span>
          </div>
          <textarea id="wish-message-input" rows="4" maxlength="10000" required
            placeholder="Chúc Shi luôn giữ nụ cười rạng rỡ, mạnh khỏe và cháy hết mình ở mọi giải đấu sắp tới nhé! 🎀"
            class="w-full px-4 py-3 rounded-2xl bg-blush border border-pastelPink/70 text-sm text-cocoa placeholder:text-cocoaLight/60 focus:outline-none focus:border-roseWarm focus:bg-white transition-colors resize-none leading-relaxed"></textarea>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p class="text-[11px] text-cocoaLight leading-snug">
            🛡️ Mọi lời nhắn mới hoặc sau khi chỉnh sửa đều được kiểm duyệt trước khi lên tường để bảo vệ góc nhỏ của Shi.
          </p>
          <div class="flex items-center gap-2 shrink-0">
            ${isEditing ? `
              <button id="wish-cancel-edit-btn-2" type="button"
                class="px-4 py-2.5 rounded-2xl bg-blushSoft hover:bg-pastelPink/50 text-cocoa text-xs sm:text-sm font-bold transition-colors">
                Hủy
              </button>
            ` : ""}
            <button id="wish-submit-btn" type="submit"
              class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-roseWarm hover:bg-roseDeep disabled:opacity-60 text-white font-display font-bold text-sm shadow-pastel transition-all cursor-pointer">
              ${isEditing ? "💾 Lưu & Gửi duyệt lại" : "💌 Gửi lời chúc cho Shi"}
            </button>
          </div>
        </div>
      </form>
    </div>
  `;

  document.getElementById("wish-logout-btn")?.addEventListener("click", signOutForWish);
  document.getElementById("wish-cancel-edit-btn")?.addEventListener("click", cancelEditWish);
  document.getElementById("wish-cancel-edit-btn-2")?.addEventListener("click", cancelEditWish);
  document.getElementById("wish-form")?.addEventListener("submit", handleWishSubmit);

  const msgInput = document.getElementById("wish-message-input");
  const counterEl = document.getElementById("wish-char-count");
  msgInput?.addEventListener("input", () => {
    if (counterEl) counterEl.textContent = `${msgInput.value.length}/10000`;
  });

  container.querySelectorAll("[data-note-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const savedName = document.getElementById("wish-author-input")?.value || "";
      const savedMsg = document.getElementById("wish-message-input")?.value || "";
      wishState.selectedColor = btn.dataset.noteColor;
      renderComposerCard();
      const nEl = document.getElementById("wish-author-input");
      const mEl = document.getElementById("wish-message-input");
      const cEl = document.getElementById("wish-char-count");
      if (nEl) nEl.value = savedName;
      if (mEl) mEl.value = savedMsg;
      if (cEl) cEl.textContent = `${savedMsg.length}/500`;
    });
  });
}

// ==================== BẢNG KIỂM DUYỆT RIÊNG CHO ADMIN (2 CỘT x 3 HÀNG LAPTOP · 1 CỘT x 4 HÀNG MOBILE) ====================
function changeAdminWishesPage(newPage) {
  const panelEl = document.getElementById("wish-admin-panel");
  const gridEl = document.getElementById("wish-admin-grid");
  const pageSize = getAdminWishesPageSize();

  if (isWishDesktopViewport() && gridEl && gridEl.children.length === pageSize && gridEl.offsetHeight > 0) {
    lockedAdminMinHeight = gridEl.offsetHeight;
  }

  if (typeof window.scrollToListTopOnPageChange === "function") {
    window.scrollToListTopOnPageChange(panelEl, () => {
      wishState.adminPage = newPage;
      renderAdminPanel();
    });
  } else {
    wishState.adminPage = newPage;
    renderAdminPanel();
  }
}

function renderAdminPanel() {
  const panel = document.getElementById("wish-admin-panel");
  if (!panel) return;

  if (!wishState.isAdmin) {
    panel.classList.add("hidden");
    panel.innerHTML = "";
    return;
  }

  panel.classList.remove("hidden");

  const counts = {
    pending: wishState.adminWishes.filter((w) => w.status === "pending").length,
    approved: wishState.adminWishes.filter((w) => w.status === "approved").length,
    hidden: wishState.adminWishes.filter((w) => w.status === "hidden").length,
    all: wishState.adminWishes.length
  };

  const tabs = [
    { key: "pending", label: `⏳ Chờ duyệt (${counts.pending})` },
    { key: "approved", label: `✅ Đã lên tường (${counts.approved})` },
    { key: "hidden", label: `🙈 Đã ẩn (${counts.hidden})` },
    { key: "all", label: `📋 Tất cả (${counts.all})` }
  ];

  const list = getFilteredAdminWishes();
  const pageSize = getAdminWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  if (wishState.adminPage > totalPages) wishState.adminPage = totalPages;
  if (wishState.adminPage < 1) wishState.adminPage = 1;

  const start = (wishState.adminPage - 1) * pageSize;
  const pageItems = list.slice(start, start + pageSize);

  panel.innerHTML = `
    <div class="rounded-[2rem] bg-white border-2 border-roseWarm/60 shadow-pastelHover p-4 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-roseWarm text-white text-[11px] font-extrabold">
            👑 CHẾ ĐỘ KIỂM DUYỆT ADMIN
          </span>
          <h3 class="font-display text-lg sm:text-xl font-bold text-cocoa mt-1.5">
            Hòm thư chờ bạn duyệt cho Shizuka
          </h3>
        </div>
        <button id="wish-admin-refresh" type="button"
          class="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-blushSoft hover:bg-pastelPink/60 text-roseWarm text-xs font-extrabold transition-colors">
          🔄 Làm mới hòm thư
        </button>
      </div>

      <div class="flex items-center gap-2 overflow-x-auto pb-1 pastel-scroll">
        ${tabs.map((t) => `
          <button type="button" data-admin-filter="${t.key}"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
              wishState.adminFilter === t.key
                ? "bg-roseWarm text-white border-roseWarm shadow-sm"
                : "bg-blush text-cocoa border-pastelPink/60 hover:bg-blushSoft"
            }">
            ${t.label}
          </button>
        `).join("")}
      </div>

      ${list.length === 0 ? `
        <div class="rounded-2xl bg-blush p-6 text-center text-xs sm:text-sm font-semibold text-cocoaLight">
          ${wishState.adminFilter === "pending"
            ? "Tuyệt vời! Hiện không có lời nhắn nào đang chờ duyệt cả 🎀"
            : "Chưa có lời nhắn nào trong mục này."}
        </div>
      ` : `
        <div id="wish-admin-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 content-start items-stretch">
          ${pageItems.map((w) => {
            const statusBadge =
              w.status === "approved"
                ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold shrink-0">✅ Đã duyệt</span>`
                : (w.status === "hidden"
                  ? `<span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-300 text-[10px] font-extrabold shrink-0">🙈 Đã ẩn</span>`
                  : `<span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 text-[10px] font-extrabold shrink-0">⏳ Chờ duyệt${w.isEdited ? " (Mới sửa)" : ""}</span>`);

            return `
              <div class="rounded-2xl bg-blush/70 border border-pastelPink/60 p-4 flex flex-col justify-between gap-2.5 min-w-0">
                <div class="space-y-2 min-w-0">
                  <div class="flex flex-wrap items-center justify-between gap-1.5">
                    <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span class="font-display font-bold text-sm text-cocoa truncate max-w-[160px]">${escapeWishHTML(w.authorName)}</span>
                      ${statusBadge}
                    </div>
                    <span class="text-[11px] font-bold text-cocoaLight shrink-0">📅 ${formatWishDate(w)}</span>
                  </div>

                  <p class="text-[11px] text-cocoaLight truncate" title="${escapeWishHTML(w.email || "ẩn email")}">
                    ${escapeWishHTML(w.email || "ẩn email")}
                  </p>

                  <p class="text-sm text-cocoa whitespace-pre-line break-words leading-relaxed bg-white rounded-xl p-3 border border-pastelPink/40">
                    ${escapeWishHTML(w.message)}
                  </p>
                </div>

                <div class="flex flex-wrap items-center justify-end gap-1.5 pt-1">
                  ${w.status !== "approved" ? `
                    <button type="button" data-admin-approve="${w.id}"
                      class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors">
                      ✅ Duyệt lên tường
                    </button>
                  ` : ""}
                  ${w.status !== "hidden" ? `
                    <button type="button" data-admin-hide="${w.id}"
                      class="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-extrabold transition-colors">
                      🙈 Ẩn bài
                    </button>
                  ` : ""}
                  <button type="button" data-admin-delete="${w.id}"
                    class="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-extrabold transition-colors">
                    🗑️ Xóa
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div id="wish-admin-pagination" class="pt-1 flex items-center justify-center"></div>
      `}
    </div>
  `;

  document.getElementById("wish-admin-refresh")?.addEventListener("click", loadWishesData);

  panel.querySelectorAll("[data-admin-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      wishState.adminFilter = btn.dataset.adminFilter;
      wishState.adminPage = 1;
      lockedAdminMinHeight = 0;
      renderAdminPanel();
    });
  });

  panel.querySelectorAll("[data-admin-approve]").forEach((btn) => {
    btn.addEventListener("click", () => adminChangeWishStatus(btn.dataset.adminApprove, "approved"));
  });
  panel.querySelectorAll("[data-admin-hide]").forEach((btn) => {
    btn.addEventListener("click", () => adminChangeWishStatus(btn.dataset.adminHide, "hidden"));
  });
  panel.querySelectorAll("[data-admin-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deleteWishById(btn.dataset.adminDelete));
  });

  const adminGrid = document.getElementById("wish-admin-grid");
  if (adminGrid) {
    adminGrid.style.overflowAnchor = "none";
    syncDesktopAdminLock();
  }

  const adminPaginationEl = document.getElementById("wish-admin-pagination");
  if (list.length > 0 && adminPaginationEl && typeof window.renderSmartPagination === "function") {
    window.renderSmartPagination({
      containerEl: adminPaginationEl,
      currentPage: wishState.adminPage,
      totalPages,
      prefix: "admin-wishes",
      onPageChange: changeAdminWishesPage
    });
  }
}

// ==================== LỜI NHẮN BẠN ĐÃ GỬI (2 CỘT x 3 HÀNG LAPTOP · 2 CỘT x 2 HÀNG ĐIỆN THOẠI) ====================
function changeMyWishesPage(newPage) {
  const panelEl = document.getElementById("wish-my-list-panel");
  const gridEl = document.getElementById("wish-my-grid");
  const pageSize = getMyWishesPageSize();

  if (isWishDesktopViewport() && gridEl && gridEl.children.length === pageSize && gridEl.offsetHeight > 0) {
    lockedMyWishesMinHeight = gridEl.offsetHeight;
  }

  if (typeof window.scrollToListTopOnPageChange === "function") {
    window.scrollToListTopOnPageChange(panelEl, () => {
      wishState.myWishesPage = newPage;
      renderMyWishesPanel();
    });
  } else {
    wishState.myWishesPage = newPage;
    renderMyWishesPanel();
  }
}

function renderMyWishesPanel() {
  const panel = document.getElementById("wish-my-list-panel");
  if (!panel) return;

  if (!wishState.user || wishState.myWishes.length === 0) {
    panel.classList.add("hidden");
    panel.innerHTML = "";
    return;
  }

  panel.classList.remove("hidden");

  const pageSize = getMyWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(wishState.myWishes.length / pageSize));
  if (wishState.myWishesPage > totalPages) wishState.myWishesPage = totalPages;
  if (wishState.myWishesPage < 1) wishState.myWishesPage = 1;

  const start = (wishState.myWishesPage - 1) * pageSize;
  const pageItems = wishState.myWishes.slice(start, start + pageSize);

  panel.innerHTML = `
    <div class="rounded-[2rem] bg-white/95 border border-pastelPink/60 shadow-sm p-4 sm:p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="font-display text-base sm:text-lg font-bold text-cocoa flex items-center gap-2">
          <span>📝</span> Lời nhắn bạn đã gửi (${wishState.myWishes.length})
        </h3>
        <span class="text-[11px] font-bold text-cocoaLight">Chỉ bạn mới sửa hoặc xóa được bài của mình</span>
      </div>

      <div id="wish-my-grid" class="grid grid-cols-2 gap-2.5 sm:gap-3.5 content-start items-stretch">
        ${pageItems.map((w) => {
          const theme = NOTE_THEMES[w.noteColor] || NOTE_THEMES.pink;
          const statusHTML =
            w.status === "approved"
              ? `<span class="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px] sm:text-[10px] font-extrabold leading-tight">✅ <span class="sm:hidden ml-0.5">Đã duyệt</span><span class="hidden sm:inline ml-0.5">Đã lên tường cho Shi đọc</span></span>`
              : (w.status === "hidden"
                ? `<span class="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-300 text-[9px] sm:text-[10px] font-extrabold leading-tight">🙈 Đang tạm ẩn</span>`
                : `<span class="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 text-[9px] sm:text-[10px] font-extrabold leading-tight">⏳ Chờ duyệt${w.isEdited ? " lại" : ""}</span>`);

          return `
            <div class="rounded-2xl border p-3 sm:p-4 flex flex-col justify-between gap-2 sm:gap-2.5 ${theme.card}">
              <div class="space-y-2 min-w-0">
                <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-1 sm:gap-2">
                  <span class="font-display font-bold text-xs sm:text-sm ${theme.accent} truncate">🎀 ${escapeWishHTML(w.authorName)}</span>
                  <div class="self-start sm:self-auto">${statusHTML}</div>
                </div>

                <p class="text-xs sm:text-sm text-cocoa whitespace-pre-line break-words leading-relaxed">
                  ${escapeWishHTML(w.message)}
                </p>

                ${w.status === "pending" ? `
                  <p class="text-[10px] sm:text-[11px] italic text-amber-800 bg-white/75 rounded-xl px-2.5 sm:px-3 py-1.5 border border-amber-200/70 leading-snug">
                    💌 Lời nhắn đang chờ kiểm duyệt để lên tường cho Shi đọc nhé!
                  </p>
                ` : ""}
              </div>

              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-black/5">
                <span class="text-[10px] sm:text-[11px] font-bold text-cocoaLight">📅 ${formatWishDate(w)}</span>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-my-edit="${w.id}"
                    class="flex-1 sm:flex-none px-2 sm:px-3 py-1 rounded-xl bg-white hover:bg-blushSoft text-roseWarm border border-pastelPink/70 text-[10px] sm:text-[11px] font-extrabold transition-colors text-center">
                    ✏️ Sửa
                  </button>
                  <button type="button" data-my-delete="${w.id}"
                    class="flex-1 sm:flex-none px-2 sm:px-3 py-1 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-[10px] sm:text-[11px] font-extrabold transition-colors text-center">
                    🗑️ Xóa
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div id="wish-my-pagination" class="pt-1 flex items-center justify-center"></div>
    </div>
  `;

  const gridEl = document.getElementById("wish-my-grid");
  if (gridEl) {
    gridEl.style.overflowAnchor = "none";
    syncDesktopMyWishesLock();
  }

  panel.querySelectorAll("[data-my-edit]").forEach((btn) => {
    btn.addEventListener("click", () => startEditWish(btn.dataset.myEdit));
  });
  panel.querySelectorAll("[data-my-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deleteWishById(btn.dataset.myDelete));
  });

  const paginationEl = document.getElementById("wish-my-pagination");
  if (typeof window.renderSmartPagination === "function") {
    window.renderSmartPagination({
      containerEl: paginationEl,
      currentPage: wishState.myWishesPage,
      totalPages,
      prefix: "my-wishes",
      onPageChange: changeMyWishesPage
    });
  }
}

// ==================== TƯỜNG GIẤY NOTE CÔNG KHAI (3x3 LAPTOP · 1x4 ĐIỆN THOẠI · KHÔNG GIẬT) ====================
function changeWishesPage(newPage) {
  const gridEl = document.getElementById("wish-wall-grid");
  const pageSize = getWishesPageSize();

  if (isWishDesktopViewport() && gridEl && gridEl.children.length === pageSize && gridEl.offsetHeight > 0) {
    lockedWishWallMinHeight = gridEl.offsetHeight;
  }

  if (typeof window.scrollToListTopOnPageChange === "function") {
    window.scrollToListTopOnPageChange(gridEl, () => {
      wishState.wallPage = newPage;
      renderPublicWall();
    });
  } else {
    wishState.wallPage = newPage;
    renderPublicWall();
  }
}

function renderPublicWall() {
  const countEl = document.getElementById("wish-wall-count");
  const gridEl = document.getElementById("wish-wall-grid");
  const paginationEl = document.getElementById("wish-wall-pagination");
  if (!gridEl) return;

  gridEl.className = "grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2 content-start items-start";
  gridEl.style.overflowAnchor = "none";

  const total = wishState.approvedWishes.length;
  if (countEl) countEl.textContent = `${total} lời chúc`;

  if (wishState.isLoading) {
    gridEl.style.minHeight = "";
    gridEl.innerHTML = `
      <div class="col-span-full rounded-3xl bg-white border border-pastelPink/50 p-10 text-center space-y-2">
        <div class="text-2xl animate-pulse">💌</div>
        <p class="text-sm font-bold text-cocoaLight">Đang mở hòm thư lời chúc gửi Shizuka...</p>
      </div>
    `;
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  if (total === 0) {
    gridEl.style.minHeight = "";
    gridEl.innerHTML = `
      <div class="col-span-full rounded-3xl bg-white border border-dashed border-pastelPink p-10 text-center space-y-2">
        <div class="text-3xl">🌸</div>
        <h4 class="font-display text-base sm:text-lg font-bold text-cocoa">Hòm thư đang chờ lá thư đầu tiên!</h4>
        <p class="text-xs sm:text-sm text-cocoaLight">Hãy đăng nhập Google ở khung phía trên để gửi lời chúc ấm áp đầu tiên dành tặng Shizuka nhé 🎀</p>
      </div>
    `;
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  const pageSize = getWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (wishState.wallPage > totalPages) wishState.wallPage = totalPages;
  if (wishState.wallPage < 1) wishState.wallPage = 1;

  const start = (wishState.wallPage - 1) * pageSize;
  const pageItems = wishState.approvedWishes.slice(start, start + pageSize);

  gridEl.innerHTML = pageItems.map((w) => {
    const theme = NOTE_THEMES[w.noteColor] || NOTE_THEMES.pink;
    const isOwner = wishState.user && w.uid === wishState.user.uid;

    return `
      <article class="relative rounded-[1.8rem] border p-5 pt-6 shadow-pastel hover:shadow-pastelHover hover:-translate-y-0.5 transition-shadow flex flex-col justify-between gap-4 ${theme.card}">
        <span class="absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-4 rounded-full ${theme.tape} opacity-85 shadow-sm"></span>

        <p class="text-sm text-cocoa whitespace-pre-line break-words leading-relaxed">
          “${escapeWishHTML(w.message)}”
        </p>

        <div class="pt-3 border-t border-black/5 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display font-bold text-sm ${theme.accent} truncate">
              🎀 ${escapeWishHTML(w.authorName)}
            </span>
            <span class="text-[11px] font-bold text-cocoaLight shrink-0">${formatWishDate(w)}</span>
          </div>

          ${(isOwner || wishState.isAdmin) ? `
            <div class="flex flex-wrap items-center justify-end gap-1.5 pt-1">
              ${isOwner ? `
                <button type="button" data-wall-edit="${w.id}"
                  class="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white text-roseWarm border border-pastelPink/70 text-[11px] font-extrabold">
                  ✏️ Sửa
                </button>
              ` : ""}
              ${wishState.isAdmin ? `
                <button type="button" data-wall-hide="${w.id}"
                  class="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-slate-100 text-slate-700 border border-slate-300 text-[11px] font-extrabold">
                  🙈 Ẩn
                </button>
              ` : ""}
              <button type="button" data-wall-delete="${w.id}"
                class="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-rose-50 text-rose-600 border border-rose-200 text-[11px] font-extrabold">
                🗑️ Xóa
              </button>
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }).join("");

  syncDesktopWishWallLock();

  gridEl.querySelectorAll("[data-wall-edit]").forEach((btn) => {
    btn.addEventListener("click", () => startEditWish(btn.dataset.wallEdit));
  });
  gridEl.querySelectorAll("[data-wall-hide]").forEach((btn) => {
    btn.addEventListener("click", () => adminChangeWishStatus(btn.dataset.wallHide, "hidden"));
  });
  gridEl.querySelectorAll("[data-wall-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deleteWishById(btn.dataset.wallDelete));
  });

  if (typeof window.renderSmartPagination === "function") {
    window.renderSmartPagination({
      containerEl: paginationEl,
      currentPage: wishState.wallPage,
      totalPages,
      prefix: "wishes",
      onPageChange: changeWishesPage
    });
  }
}

// ==================== KHỞI CHẠY LẮNG NGHE TÀI KHOẢN GOOGLE ====================
window.addEventListener("DOMContentLoaded", () => {
  if (!window.forshiFirebaseReady || !window.forshiAuth) {
    renderWishesSection();
    return;
  }

  window.forshiAuth.onAuthStateChanged(async (user) => {
    wishState.user = user || null;
    const adminList = Array.isArray(window.FORSHI_ADMIN_EMAILS)
      ? window.FORSHI_ADMIN_EMAILS.map((e) => String(e || "").trim().toLowerCase()).filter(Boolean)
      : (window.FORSHI_ADMIN_EMAIL ? [String(window.FORSHI_ADMIN_EMAIL).trim().toLowerCase()] : []);
    const userEmail = String((user && user.email) || "").trim().toLowerCase();
    wishState.isAdmin = Boolean(user && userEmail && adminList.includes(userEmail));
    await loadWishesData();
  });
});
