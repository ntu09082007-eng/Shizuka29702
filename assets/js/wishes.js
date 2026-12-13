/* =========================================================================
   HÒM THƯ & TƯỜNG LỜI CHÚC GỬI SHIZUKA (ĐỒNG BỘ 100% TÍNH NĂNG NGÂN BUTTER)
- Công tắc SHIZUKA_MAILBOX_ONLY: tạm ẩn 5 tab khác + gắn đếm ngược lên Header
- Tách 5 collection: wish_cards, wish_contents (khoá 24/12), wish_emails,
     wish_meta (đồng bộ cache), wish_read_states (đồng bộ thư đã đọc theo Gmail)
- Tối ưu quota: cache thẻ, cache nội dung thư & cache Gmail Admin (chỉ tải thư mới)
- Full Emoji Picker (native), 8 màu giấy pastel, tối đa 10.000 ký tự
- Pháo giấy 24/12, mưa Kitty (./kitty/kitty1..3.png) & phát tối đa 50 voice
     trong ./audio/ (voice1.mp3..voice50.mp3, nghỉ 2s, lọc chúc ngủ ngon 21h–5h)
   ========================================================================= */

// >> CÔNG TẮC CHẾ ĐỘ CHỈ HIỆN HÒM THƯ (đổi thành false khi muốn mở lại đủ 6 tab)
const SHIZUKA_MAILBOX_ONLY = true;

const MAX_WISH_CHARS = 10000;
const SUBMIT_COOLDOWN_MS = 15 * 1000; // Nghỉ 15 giây giữa 2 lần gửi
const LAST_SUBMIT_KEY = "shizuka29702_last_submit_ms";
const UNLOCK_TIME_MS = new Date(window.SHIZUKA29702_UNLOCK_ISO || "2026-12-24T00:00:00+07:00").getTime();
const CARDS_CACHE_KEY = "shizuka29702_approved_cards_v3";
const CARDS_CACHE_TTL_MS = 15 * 60 * 1000;
const MSG_CACHE_PREFIX = "shizuka29702_msg_v3_";
const ADMIN_EMAILS_CACHE_KEY = "shizuka29702_admin_emails_v1";
const READ_WISHES_KEY_PREFIX = "shizuka29702_read_wishes_v2_";
const NICKNAME_KEY_PREFIX = "shizuka29702_nickname_v1_";
const EMPTY_ICON_PLACEHOLDER = "\u200B";
const NATIVE_EMOJI_DATA_URL = "https://cdn.jsdelivr.net/npm/@emoji-mart/data@1.2.1/sets/15/native.json";

const NOTE_THEMES = {
  blush: {
    label: "Hồng",
    bgCss: "linear-gradient(145deg, #FFF5F8 0%, #FFDFE9 100%)",
    borderClass: "border-[#F2BDCE]",
    tapeClass: "bg-[#F2B3C8]/80",
    accentClass: "text-[#A64467]",
    dotColor: "#F2B3C8"
  },
  cream: {
    label: "Kem",
    bgCss: "linear-gradient(145deg, #FFFFFF 0%, #F6F1E6 100%)",
    borderClass: "border-[#E5DAC7]",
    tapeClass: "bg-[#E2D3BA]/80",
    accentClass: "text-[#635140]",
    dotColor: "#E2D3BA"
  },
  sky: {
    label: "Xanh dương",
    bgCss: "linear-gradient(145deg, #F4FAFF 0%, #D9ECFF 100%)",
    borderClass: "border-[#B8D7F5]",
    tapeClass: "bg-[#A9CEF5]/80",
    accentClass: "text-[#2E6299]",
    dotColor: "#A9CEF5"
  },
  sage: {
    label: "Xanh lá",
    bgCss: "linear-gradient(145deg, #F4FBF6 0%, #DAF0E0 100%)",
    borderClass: "border-[#B7DFC2]",
    tapeClass: "bg-[#A9D9B6]/80",
    accentClass: "text-[#2E6E46]",
    dotColor: "#A9D9B6"
  },
  peach: {
    label: "Cam",
    bgCss: "linear-gradient(145deg, #FFF8F2 0%, #FFE2CC 100%)",
    borderClass: "border-[#F3C5A3]",
    tapeClass: "bg-[#F4BE98]/80",
    accentClass: "text-[#A6532D]",
    dotColor: "#F4BE98"
  },
  butter: {
    label: "Vàng",
    bgCss: "linear-gradient(145deg, #FFFDF0 0%, #FFF0BE 100%)",
    borderClass: "border-[#EED587]",
    tapeClass: "bg-[#F2D27A]/80",
    accentClass: "text-[#8F6413]",
    dotColor: "#F2D27A"
  },
  lilac: {
    label: "Tím",
    bgCss: "linear-gradient(145deg, #FAF6FF 0%, #E9DEFF 100%)",
    borderClass: "border-[#D2BFF5]",
    tapeClass: "bg-[#C8B2F2]/80",
    accentClass: "text-[#6D47A6]",
    dotColor: "#C8B2F2"
  },
  oat: {
    label: "Be",
    bgCss: "linear-gradient(145deg, #FAF6F0 0%, #EFE3D1 100%)",
    borderClass: "border-[#DECBB1]",
    tapeClass: "bg-[#D9C2A3]/80",
    accentClass: "text-[#7A5B3E]",
    dotColor: "#D9C2A3"
  }
};

function getReadWishesStorageKey(uid = null) {
  return READ_WISHES_KEY_PREFIX + (uid || "guest");
}

function loadReadWishIds(uid = null) {
  try {
    const raw = localStorage.getItem(getReadWishesStorageKey(uid));
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch (e) {
    return new Set();
  }
}

function saveReadWishIds(idSet, uid = null) {
  try {
    localStorage.setItem(getReadWishesStorageKey(uid), JSON.stringify(Array.from(idSet)));
  } catch (e) {}
}

function loadSavedNickname(uid) {
  if (!uid) return "";
  try {
    return (localStorage.getItem(NICKNAME_KEY_PREFIX + uid) || "").trim();
  } catch (e) {
    return "";
  }
}

function saveNickname(uid, name) {
  if (!uid || !name) return;
  try {
    localStorage.setItem(NICKNAME_KEY_PREFIX + uid, String(name).trim());
  } catch (e) {}
}

const wishState = {
  user: null,
  isAdmin: false,
  adminViewMode: "admin", // "admin" | "guest_before" | "guest_after"
  approvedWishes: [],
  myWishes: [],
  adminWishes: [],
  loadedContentMap: new Map(),
  readWishIds: loadReadWishIds(null),
  wallReadFilter: "all", // "all" | "unread" | "read"
  readerContext: null, // "wall" | "my" | "admin"
  readerCurrentId: null,
  readerWallSnapshotIds: null,
  readerLoadSeq: 0,
  adminFilter: "pending",
  adminSearchQuery: "",
  searchQuery: "",
  adminPage: 1,
  myWishesPage: 1,
  wallPage: 1,
  selectedColor: "blush",
  selectedIcon: "",
  editingWishId: null,
  isSubmitting: false,
  isLoading: true,
  loadError: false,
  justSignedInFromCTA: false,
  hasAutoUnlocked: false,
  hasFiredUnlockConfetti: false
};

let activeLoadSeq = 0;

// ==================== CHẾ ĐỘ CHỈ HIỆN HÒM THƯ (ẨN TẠM 5 TAB + ĐẾM NGƯỢC HEADER) ====================
function setupMailboxOnlyMode() {
  if (!SHIZUKA_MAILBOX_ONLY) return;

  const enforceMailboxPanel = () => {
    const loiNhan = document.getElementById("loi-nhan");
    if (loiNhan) loiNhan.classList.remove("hidden");

    const hiddenTargets = new Set([
      "ho-so",
      "thanh-tich",
      "thu-vien-anh",
      "thu-vien",
      "su-kien",
      "tiktok-live"
    ]);

    document.querySelectorAll("[data-tab-target]").forEach((el) => {
      const targetId = el.getAttribute("data-tab-target");
      if (targetId && targetId !== "loi-nhan") hiddenTargets.add(targetId);
    });

    hiddenTargets.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sec.classList.add("hidden");
    });

    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) mobileMenu.classList.add("hidden");
  };

  enforceMailboxPanel();

  // Làm sạch URL nếu có hash của các tab đang tạm ẩn
  if (location.hash && location.hash !== "#loi-nhan") {
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {}
  }

  // Theo dõi để tránh main.js ẩn nhầm #loi-nhan khi vừa mở trang
  const loiNhanEl = document.getElementById("loi-nhan");
  if (loiNhanEl && typeof MutationObserver !== "undefined") {
    const observer = new MutationObserver(() => {
      if (loiNhanEl.classList.contains("hidden")) {
        enforceMailboxPanel();
      }
    });
    observer.observe(loiNhanEl, { attributes: true, attributeFilter: ["class"] });
  }

  // Bấm logo shizuka29702 sẽ cuộn mượt lên đầu trang giống bên Ngân
  document.querySelectorAll("header a[data-tab-target]").forEach((logoLink) => {
    logoLink.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (location.hash) {
          try {
            history.replaceState(null, "", location.pathname + location.search);
          } catch (err) {}
        }
      },
      true
    );
  });

  window.addEventListener("hashchange", () => {
    enforceMailboxPanel();
    if (location.hash && location.hash !== "#loi-nhan") {
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch (e) {}
    }
  });

  // Đưa nút loa + cục đếm ngược vào góc phải Header (y chang bố cục bên Ngân)
  const headerRow = document.querySelector("header > div > div");
  if (!headerRow) return;

  headerRow.querySelectorAll("nav").forEach((nav) => {
    nav.style.display = "none";
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  if (mobileBtn) mobileBtn.style.display = "none";

  let rightTools = document.getElementById("shi-header-right-tools");
  if (!rightTools) {
    rightTools = document.createElement("div");
    rightTools.id = "shi-header-right-tools";
    rightTools.className = "flex items-center gap-2 shrink-0";
    headerRow.appendChild(rightTools);
  }

  const soundBtn = document.getElementById("shi-sound-toggle");
  if (soundBtn && soundBtn.parentElement !== rightTools) {
    const oldParent = soundBtn.parentElement;
    rightTools.appendChild(soundBtn);
    if (oldParent && oldParent !== headerRow && oldParent.closest("header")) {
      const hasOtherVisibleChild = Array.from(oldParent.children).some(
        (el) => !el.matches(".nav-tab-link, #mobile-menu-btn")
      );
      if (!hasOtherVisibleChild) oldParent.style.display = "none";
    }
  }

  if (!document.getElementById("header-countdown-pill")) {
    const pill = document.createElement("div");
    pill.id = "header-countdown-pill";
    pill.className =
      "hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm shrink-0";
    pill.innerHTML = `<span>🔒</span><span id="header-countdown-text">Đang tính giờ mở khoá...</span>`;
    rightTools.appendChild(pill);
  }
}

function cleanWishIcon(icon) {
  return typeof icon === "string" ? icon.replace(/\u200B/g, "").trim() : "";
}

function renderWishEmojiHTML(emoji, sizeClass = "text-lg") {
  const clean = cleanWishIcon(emoji);
  if (!clean) return "";
  return `<span class="inline-block leading-none select-none ${sizeClass}">${escapeWishHTML(clean)}</span>`;
}

function getRemainingCooldownSec() {
  try {
    const last = Number(localStorage.getItem(LAST_SUBMIT_KEY) || 0);
    const diff = SUBMIT_COOLDOWN_MS - (Date.now() - last);
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  } catch (e) {
    return 0;
  }
}

function markLastSubmitNow() {
  try {
    localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
  } catch (e) {}
}

let unsubscribeReadState = null;
let syncedReadUid = undefined;

function stopReadStateSync() {
  if (typeof unsubscribeReadState === "function") {
    unsubscribeReadState();
    unsubscribeReadState = null;
  }
  syncedReadUid = undefined;
}

function startReadStateSync(uid) {
  const targetUid = uid || null;
  if (syncedReadUid === targetUid && (targetUid === null || unsubscribeReadState)) return;

  stopReadStateSync();
  syncedReadUid = targetUid;
  wishState.readWishIds = loadReadWishIds(targetUid);

  if (!targetUid || !window.shizuka29702Firestore) {
    renderPublicWall();
    return;
  }

  const docRef = window.shizuka29702Firestore.collection("wish_read_states").doc(targetUid);
  unsubscribeReadState = docRef.onSnapshot(
    (snap) => {
      const data = snap.exists ? snap.data() : null;
      const cloudIds = data && Array.isArray(data.readIds) ? data.readIds : [];
      const nextSet = new Set(cloudIds);

      let changed = nextSet.size !== wishState.readWishIds.size;
      if (!changed) {
        for (const id of nextSet) {
          if (!wishState.readWishIds.has(id)) {
            changed = true;
            break;
          }
        }
      }

      wishState.readWishIds = nextSet;
      saveReadWishIds(nextSet, targetUid);
      if (changed) renderPublicWall();
    },
    (err) => {
      console.error("Lỗi đồng bộ trạng thái đã đọc:", err);
    }
  );
}

function markWishAsRead(wishId) {
  if (!wishId || !canViewerReadPublicWall()) return;
  if (wishState.readWishIds.has(wishId)) return;

  const uid = wishState.user ? wishState.user.uid : null;
  wishState.readWishIds.add(wishId);
  saveReadWishIds(wishState.readWishIds, uid);
  renderPublicWall();

  if (uid && window.shizuka29702Firestore) {
    window.shizuka29702Firestore
      .collection("wish_read_states")
      .doc(uid)
      .set(
        {
          readIds: firebase.firestore.FieldValue.arrayUnion(wishId),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      )
      .catch((err) => console.error("Lỗi lưu trạng thái đã đọc:", err));
  }
}

function touchWallMeta(revMs = Date.now()) {
  if (!wishState.isAdmin || !window.shizuka29702Firestore) return;
  window.shizuka29702Firestore
    .collection("wish_meta")
    .doc("wall")
    .set({ rev: revMs }, { merge: true })
    .catch(() => {});
}

// ==================== HIỆU ỨNG PHÁO GIẤY MỞ KHOÁ 24/12 ====================
let confettiAnimId = null;
function launchUnlockConfetti() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const existing = document.getElementById("shi-confetti-canvas");
  if (existing) existing.remove();
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }

  const canvas = document.createElement("canvas");
  canvas.id = "shi-confetti-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.scale(dpr, dpr);

  const colors = ["#E57399", "#FFB8D0", "#FFEBF2", "#FFD166", "#DEC6FF", "#A9CEF5", "#FFFFFF"];
  const count = width < 640 ? 60 : 95;
  const particles = Array.from({ length: count }, () => {
    const fromLeft = Math.random() < 0.5;
    return {
      x: Math.random() * width,
      y: -20 - Math.random() * (height * 0.35),
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (fromLeft ? 1 : -1) * (0.4 + Math.random() * 1.4),
      vy: 2.2 + Math.random() * 2.6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      swayPhase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      isCircle: Math.random() < 0.25
    };
  });

  const startTime = performance.now();
  const durationMs = 4600;

  function tick(now) {
    const elapsed = now - startTime;
    const fadeProgress = elapsed > durationMs - 900 ? Math.max(0, (durationMs - elapsed) / 900) : 1;

    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = fadeProgress;

    let anyVisible = false;
    for (const p of particles) {
      p.swayPhase += 0.05;
      p.x += p.vx + Math.sin(p.swayPhase) * 0.8;
      p.y += p.vy;
      p.rot += p.vRot;

      if (p.y < height + 30) anyVisible = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.isCircle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    if (elapsed < durationMs && anyVisible) {
      confettiAnimId = requestAnimationFrame(tick);
    } else {
      canvas.remove();
      confettiAnimId = null;
    }
  }

  confettiAnimId = requestAnimationFrame(tick);
}

// ==================== BẢNG CHỌN FULL EMOJI CHUẨN THIẾT BỊ (MỞ TỨC THÌ) ====================
let nativeEmojiDataPromise = null;
let nativeEmojiPickerMounted = false;
let nativeEmojiPickerMounting = false;

function getNativeEmojiData() {
  if (!nativeEmojiDataPromise) {
    nativeEmojiDataPromise = fetch(NATIVE_EMOJI_DATA_URL).then((res) => {
      if (!res.ok) throw new Error("Không tải được bộ dữ liệu Emoji");
      return res.json();
    });
  }
  return nativeEmojiDataPromise;
}

function ensureEmojiPopoverDOM() {
  let overlay = document.getElementById("shi-emoji-overlay");
  let popover = document.getElementById("shi-emoji-popover");
  if (overlay && popover) return { overlay, popover };

  overlay = document.createElement("div");
  overlay.id = "shi-emoji-overlay";
  overlay.dataset.open = "0";
  overlay.className = "fixed inset-0 z-50 invisible opacity-0 pointer-events-none";
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeEmojiPickerPopover();
  });

  popover = document.createElement("div");
  popover.id = "shi-emoji-popover";
  popover.setAttribute("role", "dialog");
  popover.setAttribute("aria-label", "Chọn emoji");
  popover.className = "rounded-3xl bg-blush border border-pastelPink shadow-2xl overflow-hidden flex flex-col";
  popover.style.width = "356px";
  popover.innerHTML = `
    <div class="flex items-center justify-between gap-2 px-4 py-2.5 bg-white border-b border-pastelPink/50 shrink-0">
      <span class="font-display font-bold text-xs sm:text-sm text-cocoa">Chọn emoji</span>
      <div class="flex items-center gap-1.5">
        <button id="shi-emoji-clear-inside" type="button"
          class="hidden px-2.5 py-1 rounded-full bg-blushSoft hover:bg-pastelPink/50 text-roseWarm text-[11px] font-extrabold transition-colors cursor-pointer">
          Bỏ chọn
        </button>
        <button id="shi-emoji-close-btn" type="button" aria-label="Đóng"
          class="w-7 h-7 rounded-full bg-blushSoft hover:bg-pastelPink/50 text-cocoa flex items-center justify-center text-xs font-extrabold transition-colors cursor-pointer">
          ✕
        </button>
      </div>
    </div>

    <div id="shi-emoji-mount" class="bg-blush flex items-center justify-center">
      <div class="py-12 px-4 text-center">
        <p class="text-xs font-bold text-cocoaLight animate-pulse">Đang tải bộ biểu tượng...</p>
      </div>
    </div>
  `;

  overlay.appendChild(popover);
  document.body.appendChild(overlay);

  document.getElementById("shi-emoji-close-btn")?.addEventListener("click", closeEmojiPickerPopover);
  document.getElementById("shi-emoji-clear-inside")?.addEventListener("click", () => {
    selectWishEmoji("");
    closeEmojiPickerPopover();
  });

  return { overlay, popover };
}

async function mountNativeEmojiPicker() {
  if (nativeEmojiPickerMounted || nativeEmojiPickerMounting) return;
  ensureEmojiPopoverDOM();
  const mountEl = document.getElementById("shi-emoji-mount");
  if (!mountEl) return;

  nativeEmojiPickerMounting = true;

  try {
    if (!window.EmojiMart || !window.EmojiMart.Picker) {
      throw new Error("Thư viện EmojiMart chưa sẵn sàng");
    }

    const data = await getNativeEmojiData();
    const isSmallScreen = (document.documentElement.clientWidth || window.innerWidth) < 400;
    const picker = new window.EmojiMart.Picker({
      data,
      set: "native",
      theme: "light",
      icons: "outline",
      navPosition: "bottom",
      previewPosition: "none",
      searchPosition: "sticky",
      skinTonePosition: "search",
      perLine: isSmallScreen ? 7 : 8,
      emojiSize: 24,
      emojiButtonSize: 38,
      maxFrequentRows: 0,
      categories: ["people", "nature", "foods", "activity", "places", "objects", "symbols", "flags"],
      i18n: {
        search: "Tìm kiếm (tiếng Anh: cat, bow, heart...)",
        search_no_results_1: "Không tìm thấy biểu tượng",
        search_no_results_2: "Thử gõ từ khoá tiếng Anh nhé (VD: cat, bow, heart)",
        pick: "Chọn biểu tượng",
        add_custom: "Thêm biểu tượng",
        categories: {
          activity: "Hoạt động & Lễ hội",
          custom: "Tuỳ chỉnh",
          flags: "Cờ",
          foods: "Đồ ăn & Thức uống",
          frequent: "Gần đây",
          nature: "Động vật & Thiên nhiên",
          objects: "Đồ vật",
          people: "Biểu cảm & Con người",
          places: "Du lịch & Địa điểm",
          search: "Kết quả tìm kiếm",
          symbols: "Trái tim & Ký hiệu"
        },
        skins: {
          choose: "Chọn tông da",
          1: "Mặc định",
          2: "Sáng",
          3: "Trung bình sáng",
          4: "Trung bình",
          5: "Trung bình tối",
          6: "Tối"
        }
      },
      onEmojiSelect: (emoji) => {
        if (emoji && emoji.native) {
          selectWishEmoji(emoji.native);
          closeEmojiPickerPopover();
        }
      }
    });

    mountEl.innerHTML = "";
    mountEl.className = "bg-blush block";
    mountEl.appendChild(picker);
    nativeEmojiPickerMounted = true;
  } catch (err) {
    console.error("Lỗi tải bảng Emoji:", err);
    nativeEmojiDataPromise = null;
    mountEl.innerHTML = `
      <div class="py-10 px-4 text-center space-y-2.5">
        <p class="text-xs font-bold text-cocoaLight">Mạng hơi chậm nên chưa tải được bảng biểu tượng.</p>
        <button id="shi-emoji-retry-btn" type="button"
          class="px-3.5 py-1.5 rounded-xl bg-roseWarm text-white text-xs font-extrabold cursor-pointer">
          Thử lại
        </button>
      </div>
    `;
    document.getElementById("shi-emoji-retry-btn")?.addEventListener("click", () => {
      mountNativeEmojiPicker();
    });
  } finally {
    nativeEmojiPickerMounting = false;
  }
}

function updateSelectedEmojiTriggerUI() {
  const triggerBtn = document.getElementById("wish-icon-trigger");
  const clearBtn = document.getElementById("wish-icon-clear-btn");
  const clearInside = document.getElementById("shi-emoji-clear-inside");
  const val = cleanWishIcon(wishState.selectedIcon);

  if (triggerBtn) {
    triggerBtn.innerHTML = val
      ? `${renderWishEmojiHTML(val, "text-xl")}
         <span class="text-xs font-extrabold text-cocoa">Đổi emoji</span>
         <span class="text-[10px] text-cocoaLight">▾</span>`
      : `<span class="text-xs font-bold text-cocoaLight">Chọn emoji</span>
         <span class="text-[10px] text-cocoaLight">▾</span>`;
  }
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", !val);
    clearBtn.classList.toggle("inline-flex", Boolean(val));
  }
  if (clearInside) {
    clearInside.classList.toggle("hidden", !val);
  }
}

function selectWishEmoji(emoji) {
  wishState.selectedIcon = cleanWishIcon(emoji);
  updateSelectedEmojiTriggerUI();
}

function openEmojiPickerPopover(triggerEl) {
  const { overlay, popover } = ensureEmojiPopoverDOM();

  if (overlay.dataset.open === "1") {
    closeEmojiPickerPopover();
    return;
  }

  updateSelectedEmojiTriggerUI();
  mountNativeEmojiPicker();

  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw < 640;

  overlay.dataset.open = "1";

  if (isMobile || !triggerEl) {
    overlay.className = "fixed inset-0 z-50 flex items-center justify-center bg-berryDark/40 backdrop-blur-[2px] p-4";
    popover.style.position = "relative";
    popover.style.left = "";
    popover.style.top = "";
    popover.style.width = "100%";
    popover.style.maxWidth = "356px";
  } else {
    overlay.className = "fixed inset-0 z-50 bg-transparent";
    const rect = triggerEl.getBoundingClientRect();
    const popWidth = 356;
    const popHeight = 435;

    let left = rect.left;
    if (left + popWidth > vw - 16) left = vw - popWidth - 16;
    if (left < 16) left = 16;

    let top = rect.bottom + 8;
    if (top + popHeight > vh - 16) {
      top = Math.max(16, rect.top - popHeight - 8);
    }

    popover.style.position = "fixed";
    popover.style.width = `${popWidth}px`;
    popover.style.maxWidth = "";
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }
}

function closeEmojiPickerPopover() {
  const overlay = document.getElementById("shi-emoji-overlay");
  if (overlay) {
    overlay.dataset.open = "0";
    overlay.className = "fixed inset-0 z-50 invisible opacity-0 pointer-events-none";
  }
}

// ==================== NHẬN DIỆN TRÌNH DUYỆT TRONG APP (MXH) ====================
function detectInAppBrowser() {
  const ua = navigator.userAgent || navigator.vendor || window.opera || "";
  if (/Zalo/i.test(ua)) return "Zalo";
  if (/TikTok|BytedanceWebview|musical_ly/i.test(ua)) return "TikTok";
  if (/FBAN|FBAV|FB_IAB|Messenger/i.test(ua)) return "Facebook / Messenger";
  if (/Instagram/i.test(ua)) return "Instagram";
  if (/Line\//i.test(ua)) return "LINE";
  return "";
}

async function copyCurrentLink() {
  const url = window.location.href;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
      notifyWish("Đã copy link! Hãy dán vào Safari hoặc Chrome để đăng nhập nhé");
      return;
    }
  } catch (e) {}

  try {
    const temp = document.createElement("textarea");
    temp.value = url;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    notifyWish("Đã copy link! Hãy dán vào Safari hoặc Chrome để đăng nhập nhé");
  } catch (e) {
    notifyWish("Bạn hãy copy đường link trên thanh địa chỉ rồi mở bằng Safari/Chrome nhé!");
  }
}

function renderInAppWarningInLoginModal() {
  const appName = detectInAppBrowser();
  if (!appName) return;

  const modalBtn = document.getElementById("modal-google-login-btn");
  if (!modalBtn || document.getElementById("inapp-browser-warning")) return;

  const box = document.createElement("div");
  box.id = "inapp-browser-warning";
  box.className = "rounded-2xl bg-amber-50 border border-amber-300 p-4 text-left space-y-2.5";
  box.innerHTML = `
    <p class="text-xs font-extrabold text-amber-900">
      ⚠️ Bạn đang mở trang từ ${escapeWishHTML(appName)}
    </p>
    <p class="text-[11px] sm:text-xs text-amber-800 leading-relaxed">
      Một số máy (nhất là Android) có thể bị Google chặn đăng nhập trong ứng dụng này. Bạn cứ thử bấm <strong>Tiếp tục với Google</strong> bên dưới; nếu báo lỗi, hãy bấm dấu <strong>3 chấm (⋯)</strong> → chọn <strong>Mở bằng Safari / Chrome</strong> hoặc copy link nhé!
    </p>
    <button id="copy-link-inapp-btn" type="button"
      class="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold transition-colors cursor-pointer">
      Copy link web để mở bằng Safari / Chrome
    </button>
  `;

  modalBtn.parentNode.insertBefore(box, modalBtn);
  document.getElementById("copy-link-inapp-btn")?.addEventListener("click", copyCurrentLink);
}

// ==================== TIỆN ÍCH & CACHE TIẾT KIỆM QUOTA (LOCALSTORAGE) ====================
function isWishDesktopViewport() {
  return window.innerWidth >= 1024;
}

function getWishesPageSize() {
  return isWishDesktopViewport() ? 12 : 8; // Desktop: 4 cột x 3 hàng = 12 | Mobile: 2 cột x 4 hàng = 8
}

function getMyWishesPageSize() {
  return isWishDesktopViewport() ? 6 : 3; // Desktop: 3 cột x 2 hàng = 6 | Mobile: 1 cột x 3 hàng = 3
}

function getAdminWishesPageSize() {
  return isWishDesktopViewport() ? 6 : 3; // Desktop: 3 cột x 2 hàng = 6 | Mobile: 1 cột x 3 hàng = 3
}

function isTimeUnlocked() {
  return Date.now() >= UNLOCK_TIME_MS;
}

function canViewerReadPublicWall() {
  if (wishState.isAdmin) {
    if (wishState.adminViewMode === "guest_before") return false;
    if (wishState.adminViewMode === "guest_after") return true;
    return true;
  }
  return isTimeUnlocked();
}

function escapeWishHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeVietnamese(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function getNoteTiltDeg(id) {
  const s = String(id || "");
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) % 997;
  }
  const angles = [-1.6, -1.0, -0.4, 0.4, 1.0, 1.6];
  return angles[Math.abs(hash) % angles.length];
}

function extractTimeMs(ts) {
  if (!ts) return 0;
  if (typeof ts === "number") return ts;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  return 0;
}

function getWishTimestampMs(wish) {
  if (!wish) return 0;
  return wish.updatedAtMs || wish.createdAtMs || extractTimeMs(wish.updatedAt) || extractTimeMs(wish.createdAt);
}

function formatWishDate(wish) {
  const ms = wish.createdAtMs || wish.updatedAtMs || extractTimeMs(wish.createdAt) || extractTimeMs(wish.updatedAt);
  if (!ms) return "Vừa gửi";
  const d = new Date(ms);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function readCachedApprovedCards() {
  try {
    const raw = localStorage.getItem(CARDS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return null;
    return {
      rev: Number(parsed.rev || 0),
      savedAt: Number(parsed.savedAt || 0),
      items: parsed.items
    };
  } catch (e) {
    return null;
  }
}

function saveCachedApprovedCards(cards, rev = 0) {
  try {
    const clean = cards.map((c) => ({
      id: c.id,
      uid: c.uid || "",
      authorName: c.authorName || "",
      noteColor: c.noteColor || "blush",
      icon: cleanWishIcon(c.icon),
      status: c.status || "approved",
      createdAtMs: c.createdAtMs || extractTimeMs(c.createdAt),
      updatedAtMs: c.updatedAtMs || extractTimeMs(c.updatedAt)
    }));
    localStorage.setItem(
      CARDS_CACHE_KEY,
      JSON.stringify({ rev: Number(rev || 0), savedAt: Date.now(), items: clean })
    );
  } catch (e) {}
}

function clearApprovedCardsCache() {
  try {
    localStorage.removeItem(CARDS_CACHE_KEY);
  } catch (e) {}
}

function getCachedMessage(wishId, expectedUpdatedAtMs = 0) {
  const mem = wishState.loadedContentMap.get(wishId);
  if (mem) {
    if (!expectedUpdatedAtMs || (mem.t > 0 && mem.t >= expectedUpdatedAtMs)) {
      return mem.m;
    }
    return null;
  }
  try {
    const raw = localStorage.getItem(MSG_CACHE_PREFIX + wishId);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.m !== "string") return null;
    const entry = { t: Number(parsed.t || 0), m: parsed.m };
    wishState.loadedContentMap.set(wishId, entry);
    if (!expectedUpdatedAtMs || (entry.t > 0 && entry.t >= expectedUpdatedAtMs)) {
      return entry.m;
    }
  } catch (e) {}
  return null;
}

function saveCachedMessage(wishId, msg, updatedAtMs = 0) {
  const entry = { t: Number(updatedAtMs || 0), m: String(msg || "") };
  wishState.loadedContentMap.set(wishId, entry);
  try {
    localStorage.setItem(MSG_CACHE_PREFIX + wishId, JSON.stringify(entry));
  } catch (e) {}
}

function removeCachedMessage(wishId) {
  wishState.loadedContentMap.delete(wishId);
  try {
    localStorage.removeItem(MSG_CACHE_PREFIX + wishId);
  } catch (e) {}
}

function readAdminEmailsCache() {
  try {
    const raw = localStorage.getItem(ADMIN_EMAILS_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}

function saveAdminEmailsCache(mapObj) {
  try {
    localStorage.setItem(ADMIN_EMAILS_CACHE_KEY, JSON.stringify(mapObj));
  } catch (e) {}
}

function clearAdminEmailsCache() {
  try {
    localStorage.removeItem(ADMIN_EMAILS_CACHE_KEY);
  } catch (e) {}
}

function notifyWish(msg) {
  if (typeof window.showToast === "function") {
    window.showToast(msg);
  } else {
    alert(msg);
  }
}

function scrollSmoothToEl(el) {
  if (!el) return;
  const y = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - 76));
  window.scrollTo({ top: y, behavior: "smooth" });
}

function scrollToSectionIfNeeded(el) {
  if (!el) return;
  const top = el.getBoundingClientRect().top;
  if (top < 64) {
    const y = Math.max(0, Math.round(top + window.scrollY - 76));
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

function renderWishPagination({ containerEl, currentPage, totalPages, prefix, onPageChange }) {
  if (!containerEl) return;
  if (totalPages <= 1) {
    containerEl.innerHTML = "";
    return;
  }

  if (typeof window.renderSmartPagination === "function") {
    window.renderSmartPagination({
      containerEl,
      currentPage,
      totalPages,
      prefix,
      onPageChange
    });
  }
}

// Giữ hàm đồng bộ để main.js gọi khi chuyển sang tab Lời nhắn không lỗi
window.syncDesktopWishWallLock = function () {
  updateCountdownUI();
};

// ==================== ĐỒNG HỒ ĐẾM NGƯỢC ĐẾN 00:00 24/12 ====================
function updateCountdownUI() {
  const headerPill = document.getElementById("header-countdown-pill");
  const heroBox = document.getElementById("hero-countdown-box");

  const realDiff = UNLOCK_TIME_MS - Date.now();
  const isSimulatingAfter = wishState.isAdmin && wishState.adminViewMode === "guest_after";
  const showAsUnlocked = isSimulatingAfter || realDiff <= 0;

  if (showAsUnlocked) {
    if (headerPill) {
      headerPill.innerHTML = `<span>🔓</span><span id="header-countdown-text">Unlock</span>`;
    }
    if (heroBox) {
      heroBox.innerHTML = `
        <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blushSoft to-pastelPink/50 border border-pastelPink text-xs sm:text-sm font-extrabold text-roseDeep shadow-sm">
          <span>🎄</span>
          <span>MERRY CHRISTMAS — HÒM THƯ GỬI SHIZUKA ĐÃ MỞ KHOÁ! 🎀</span>
        </div>
      `;
    }

    if (realDiff <= 0 && !wishState.hasAutoUnlocked) {
      wishState.hasAutoUnlocked = true;
      renderPublicWall();
    }

    if (realDiff <= 0 && !wishState.hasFiredUnlockConfetti) {
      const tabPanel = document.getElementById("loi-nhan");
      if (SHIZUKA_MAILBOX_ONLY || (tabPanel && !tabPanel.classList.contains("hidden"))) {
        wishState.hasFiredUnlockConfetti = true;
        setTimeout(launchUnlockConfetti, 350);
      }
    }
    return;
  }

  const totalSec = Math.max(0, Math.floor(realDiff / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  const pad = (n) => String(n).padStart(2, "0");

  if (headerPill) {
    headerPill.innerHTML = `<span>🔒</span><span id="header-countdown-text">Mở khoá sau ${days} ngày - ${pad(hours)}:${pad(mins)}:${pad(secs)}</span>`;
  }

  if (heroBox) {
    heroBox.innerHTML = `
      <div class="inline-grid grid-cols-4 gap-2 sm:gap-3">
        ${[
          { val: pad(days), label: "Ngày" },
          { val: pad(hours), label: "Giờ" },
          { val: pad(mins), label: "Phút" },
          { val: pad(secs), label: "Giây" }
        ].map((item) => `
          <div class="w-16 sm:w-20 py-2.5 rounded-2xl bg-white border border-pastelPink/60 shadow-pastel flex flex-col items-center">
            <span class="font-display text-lg sm:text-2xl font-extrabold text-roseWarm leading-none tabular-nums">${item.val}</span>
            <span class="text-[10px] sm:text-[11px] font-bold text-cocoaLight mt-1">${item.label}</span>
          </div>
        `).join("")}
      </div>
    `;
  }
}

// ==================== MODAL ĐĂNG NHẬP & MODAL ĐỌC THƯ (LAZY-LOAD + LẬT THƯ) ====================
function openLoginModal() {
  renderInAppWarningInLoginModal();
  const modal = document.getElementById("login-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeLoginModal() {
  const modal = document.getElementById("login-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function getReaderNavList() {
  if (wishState.readerContext === "wall") {
    if (Array.isArray(wishState.readerWallSnapshotIds)) {
      const byId = new Map(wishState.approvedWishes.map((w) => [w.id, w]));
      return wishState.readerWallSnapshotIds.map((id) => byId.get(id)).filter(Boolean);
    }
    return getFilteredPublicWishes();
  }
  if (wishState.readerContext === "my") return wishState.myWishes;
  if (wishState.readerContext === "admin") return getFilteredAdminWishes();
  return [];
}

function updateReaderNavigationUI() {
  const navBar = document.getElementById("reader-nav-bar");
  const prevBtn = document.getElementById("reader-prev-btn");
  const nextBtn = document.getElementById("reader-next-btn");
  const counterEl = document.getElementById("reader-counter");
  if (!navBar) return;

  const list = getReaderNavList();
  const idx = list.findIndex((w) => w.id === wishState.readerCurrentId);

  if (list.length <= 1 || idx === -1) {
    navBar.classList.add("hidden");
    navBar.classList.remove("flex");
    return;
  }

  navBar.classList.remove("hidden");
  navBar.classList.add("flex");
  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx >= list.length - 1;
  if (counterEl) counterEl.textContent = `${idx + 1} / ${list.length}`;
}

function navigateWishReader(delta) {
  const list = getReaderNavList();
  const idx = list.findIndex((w) => w.id === wishState.readerCurrentId);
  if (idx === -1) return;

  const nextIdx = idx + delta;
  if (nextIdx < 0 || nextIdx >= list.length) return;

  const target = list[nextIdx];
  if (wishState.readerContext === "wall") {
    openWallWishById(target.id, false);
  } else {
    openWishReaderModal(target, undefined, wishState.readerContext);
  }
}

function openWishReaderModal(wish, customMessage, context = null) {
  const modal = document.getElementById("wish-reader-modal");
  const card = document.getElementById("wish-reader-card");
  if (!modal || !card || !wish) return;

  wishState.readerContext = context;
  wishState.readerCurrentId = wish.id;
  if (context !== "wall") {
    wishState.readerWallSnapshotIds = null;
  }

  const theme = NOTE_THEMES[wish.noteColor] || NOTE_THEMES.blush;
  card.className = `relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-[2rem] border shadow-2xl overflow-hidden animate-fadeInUp ${theme.borderClass}`;
  card.style.backgroundImage = theme.bgCss;

  const cleanIcon = cleanWishIcon(wish.icon);
  const iconEl = document.getElementById("reader-icon");
  if (iconEl) {
    if (cleanIcon) {
      iconEl.textContent = cleanIcon;
      iconEl.classList.remove("hidden");
    } else {
      iconEl.textContent = "";
      iconEl.classList.add("hidden");
    }
  }

  document.getElementById("reader-author").textContent = wish.authorName || "Ẩn danh";
  document.getElementById("reader-date").textContent = `Gửi ngày ${formatWishDate(wish)}`;
  document.getElementById("reader-message").textContent =
    typeof customMessage === "string" ? customMessage : (wish.message || "");

  const scrollBody = document.getElementById("reader-scroll-body");
  if (scrollBody) scrollBody.scrollTop = 0;

  updateReaderNavigationUI();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeWishReaderModal() {
  const modal = document.getElementById("wish-reader-modal");
  if (!modal) return;
  wishState.readerLoadSeq += 1;
  wishState.readerContext = null;
  wishState.readerCurrentId = null;
  wishState.readerWallSnapshotIds = null;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

async function openWallWishById(wishId, captureSnapshot = true) {
  const target = wishState.approvedWishes.find((w) => w.id === wishId);
  if (!target) return;

  if (!canViewerReadPublicWall()) {
    notifyWish("LOCKED — tự động mở khoá lúc 00:00 ngày 24/12!");
    return;
  }

  if (captureSnapshot) {
    wishState.readerWallSnapshotIds = getFilteredPublicWishes().map((w) => w.id);
  }

  const reqSeq = ++wishState.readerLoadSeq;

  const cachedMsg = target.message || getCachedMessage(wishId, target.updatedAtMs);
  if (cachedMsg !== null && cachedMsg !== "") {
    target.message = cachedMsg;
    openWishReaderModal(target, cachedMsg, "wall");
    markWishAsRead(wishId);
    return;
  }

  if (!window.shizuka29702Firestore) return;

  openWishReaderModal(target, "Đang mở phong thư...", "wall");

  try {
    const docSnap = await window.shizuka29702Firestore.collection("wish_contents").doc(wishId).get();
    if (reqSeq !== wishState.readerLoadSeq) return;

    if (!docSnap.exists) {
      document.getElementById("reader-message").textContent = "Lời chúc này không còn tồn tại.";
      return;
    }

    const msg = (docSnap.data() && docSnap.data().message) || "";
    target.message = msg;
    saveCachedMessage(wishId, msg, target.updatedAtMs);
    markWishAsRead(wishId);

    const readerEl = document.getElementById("reader-message");
    if (readerEl) readerEl.textContent = msg;
  } catch (err) {
    if (reqSeq !== wishState.readerLoadSeq) return;
    closeWishReaderModal();
    if (err && err.code === "permission-denied") {
      notifyWish("Đồng hồ máy bạn nhanh hơn máy chủ vài giây, chờ xíu rồi bấm mở lại nhé!");
    } else {
      console.error("Lỗi mở thư:", err);
      notifyWish("Không mở được lá thư này lúc này, hãy thử lại!");
    }
  }
}

// ==================== TẢI DỮ LIỆU TỪ FIRESTORE (5 COLLECTIONS + TỐI ƯU CACHE) ====================
async function loadWishesData(forceRefresh = false) {
  if (!window.shizuka29702FirebaseReady || !window.shizuka29702Firestore) {
    wishState.isLoading = false;
    renderWishesSection();
    return;
  }

  const seq = ++activeLoadSeq;
  wishState.loadError = false;

  if (wishState.approvedWishes.length === 0) {
    wishState.isLoading = true;
    renderWishesSection();
  }

  const db = window.shizuka29702Firestore;

  try {
    if (wishState.isAdmin) {
      const allCardsSnap = await db.collection("wish_cards").get();
      if (seq !== activeLoadSeq) return;

      const emailCache = readAdminEmailsCache();
      const rawCards = allCardsSnap.docs.map((doc) => {
        const card = doc.data() || {};
        return {
          id: doc.id,
          card,
          createdAtMs: extractTimeMs(card.createdAt),
          updatedAtMs: extractTimeMs(card.updatedAt)
        };
      });

      const validIdSet = new Set(rawCards.map((item) => item.id));
      let emailCacheChanged = false;
      Object.keys(emailCache).forEach((cachedId) => {
        if (!validIdSet.has(cachedId)) {
          delete emailCache[cachedId];
          emailCacheChanged = true;
        }
      });

      const contentMap = new Map();
      const missingContentIds = [];
      const missingEmailIds = [];

      rawCards.forEach(({ id, updatedAtMs }) => {
        const cachedMsg = getCachedMessage(id, updatedAtMs);
        if (cachedMsg !== null) {
          contentMap.set(id, { message: cachedMsg });
        } else {
          missingContentIds.push(id);
        }

        if (typeof emailCache[id] !== "string") {
          missingEmailIds.push(id);
        }
      });

      const fetchMissingContents = async () => {
        if (missingContentIds.length === 0) return;
        if (rawCards.length > 0 && missingContentIds.length >= rawCards.length * 0.7) {
          const snap = await db.collection("wish_contents").get();
          snap.docs.forEach((doc) => contentMap.set(doc.id, doc.data() || {}));
        } else {
          for (let i = 0; i < missingContentIds.length; i += 25) {
            const chunk = missingContentIds.slice(i, i + 25);
            const snaps = await Promise.all(
              chunk.map((id) => db.collection("wish_contents").doc(id).get())
            );
            snaps.forEach((snap) => {
              contentMap.set(snap.id, snap.exists ? (snap.data() || {}) : { message: "" });
            });
          }
        }
      };

      const fetchMissingEmails = async () => {
        if (missingEmailIds.length === 0) {
          if (emailCacheChanged) saveAdminEmailsCache(emailCache);
          return;
        }
        if (rawCards.length > 0 && missingEmailIds.length >= rawCards.length * 0.7) {
          const snap = await db.collection("wish_emails").get();
          snap.docs.forEach((doc) => {
            const d = doc.data() || {};
            emailCache[doc.id] = d.email || "";
          });
        } else {
          for (let i = 0; i < missingEmailIds.length; i += 25) {
            const chunk = missingEmailIds.slice(i, i + 25);
            const snaps = await Promise.all(
              chunk.map((id) => db.collection("wish_emails").doc(id).get())
            );
            snaps.forEach((snap) => {
              const d = snap.exists ? (snap.data() || {}) : {};
              emailCache[snap.id] = d.email || "";
            });
          }
        }
        missingEmailIds.forEach((id) => {
          if (typeof emailCache[id] !== "string") emailCache[id] = "";
        });
        saveAdminEmailsCache(emailCache);
      };

      await Promise.all([fetchMissingContents(), fetchMissingEmails()]);
      if (seq !== activeLoadSeq) return;

      const allMerged = rawCards
        .map(({ id, card, createdAtMs, updatedAtMs }) => {
          const c = contentMap.get(id) || {};
          const msg = c.message || "";
          if (msg) saveCachedMessage(id, msg, updatedAtMs);
          return {
            id,
            ...card,
            icon: cleanWishIcon(card.icon),
            createdAtMs,
            updatedAtMs,
            message: msg,
            email: emailCache[id] || c.email || ""
          };
        })
        .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));

      wishState.adminWishes = allMerged;
      wishState.approvedWishes = allMerged.filter((w) => w.status === "approved");
      wishState.myWishes = wishState.user
        ? allMerged.filter((w) => w.uid === wishState.user.uid)
        : [];
    } else {
      wishState.adminWishes = [];

      const wallMetaPromise = db
        .collection("wish_meta")
        .doc("wall")
        .get()
        .then((snap) => (snap.exists && snap.data() ? Number(snap.data().rev || 0) : 0))
        .catch(() => 0);

      const myWishesPromise = wishState.user
        ? Promise.all([
            db.collection("wish_cards").where("uid", "==", wishState.user.uid).get(),
            db.collection("wish_contents").where("uid", "==", wishState.user.uid).get()
          ]).then(([myCardsSnap, myContentsSnap]) => {
            const myContentMap = new Map();
            myContentsSnap.docs.forEach((doc) => myContentMap.set(doc.id, doc.data() || {}));
            return myCardsSnap.docs
              .map((doc) => {
                const card = doc.data() || {};
                const c = myContentMap.get(doc.id) || {};
                return {
                  id: doc.id,
                  ...card,
                  icon: cleanWishIcon(card.icon),
                  createdAtMs: extractTimeMs(card.createdAt),
                  updatedAtMs: extractTimeMs(card.updatedAt),
                  message: c.message || ""
                };
              })
              .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));
          })
        : Promise.resolve([]);

      const [serverRev, myWishesList] = await Promise.all([wallMetaPromise, myWishesPromise]);
      if (seq !== activeLoadSeq) return;

      const cachedObj = !forceRefresh ? readCachedApprovedCards() : null;
      const cacheIsFresh = Boolean(
        cachedObj &&
        Date.now() - cachedObj.savedAt <= CARDS_CACHE_TTL_MS &&
        (serverRev > 0 ? cachedObj.rev === serverRev : true)
      );

      let approvedCards;
      if (cacheIsFresh) {
        approvedCards = cachedObj.items;
      } else {
        const snap = await db.collection("wish_cards").where("status", "==", "approved").get();
        if (seq !== activeLoadSeq) return;
        approvedCards = snap.docs.map((doc) => {
          const card = doc.data() || {};
          return {
            id: doc.id,
            ...card,
            icon: cleanWishIcon(card.icon),
            createdAtMs: extractTimeMs(card.createdAt),
            updatedAtMs: extractTimeMs(card.updatedAt)
          };
        });
        saveCachedApprovedCards(approvedCards, serverRev);
      }

      if (myWishesList.length > 0) {
        const cardMap = new Map(approvedCards.map((c) => [c.id, c]));
        let changed = false;
        myWishesList.forEach((mw) => {
          if (mw.status === "approved") {
            const existing = cardMap.get(mw.id);
            if (!existing || (mw.updatedAtMs || 0) > (existing.updatedAtMs || 0)) {
              cardMap.set(mw.id, {
                id: mw.id,
                uid: mw.uid || "",
                authorName: mw.authorName || "",
                noteColor: mw.noteColor || "blush",
                icon: cleanWishIcon(mw.icon),
                status: "approved",
                createdAtMs: mw.createdAtMs || 0,
                updatedAtMs: mw.updatedAtMs || 0
              });
              changed = true;
            }
          } else if (cardMap.has(mw.id)) {
            cardMap.delete(mw.id);
            changed = true;
          }
        });
        if (changed) {
          approvedCards = Array.from(cardMap.values());
          saveCachedApprovedCards(approvedCards, serverRev);
        }
      }

      wishState.approvedWishes = approvedCards
        .map((card) => ({
          ...card,
          icon: cleanWishIcon(card.icon),
          message: getCachedMessage(card.id, card.updatedAtMs) || ""
        }))
        .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));
      wishState.myWishes = myWishesList;
    }
  } catch (err) {
    if (seq !== activeLoadSeq) return;
    console.error("Lỗi tải dữ liệu lời chúc:", err);
    wishState.loadError = true;
    notifyWish("Không thể tải dữ liệu lúc này, hãy bấm Tải lại!");
  } finally {
    if (seq === activeLoadSeq) {
      wishState.isLoading = false;
      renderWishesSection();

      if (wishState.justSignedInFromCTA && wishState.user) {
        wishState.justSignedInFromCTA = false;
        const composer = document.getElementById("wish-composer-card");
        scrollSmoothToEl(composer);
        setTimeout(() => {
          const nameInput = document.getElementById("wish-author-input");
          const msgInput = document.getElementById("wish-message-input");
          if (nameInput && !nameInput.value.trim()) {
            nameInput.focus();
          } else {
            msgInput?.focus();
          }
        }, 350);
      }
    }
  }
}

// ==================== ĐĂNG NHẬP / ĐĂNG XUẤT GOOGLE ====================
async function signInWithGoogleForWish() {
  if (!window.shizuka29702Auth) {
    notifyWish("Firebase chưa được cấu hình xong!");
    return;
  }

  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  wishState.justSignedInFromCTA = true;

  try {
    await window.shizuka29702Auth.signInWithPopup(provider);
    closeLoginModal();
    notifyWish("Đăng nhập thành công! Viết lời chúc gửi Shi ngay bên dưới nhé 🎀");
  } catch (err) {
    wishState.justSignedInFromCTA = false;
    if (err.code === "auth/popup-closed-by-user") return;
    if (err.code === "auth/popup-blocked") {
      try {
        await window.shizuka29702Auth.signInWithRedirect(provider);
        return;
      } catch (redirectErr) {
        console.error("Lỗi redirect Google:", redirectErr);
      }
    }
    console.error("Lỗi đăng nhập Google:", err);
    const inApp = detectInAppBrowser();
    if (inApp) {
      notifyWish(`Google chặn đăng nhập trong ${inApp}. Bấm Copy link rồi mở bằng Safari/Chrome nhé!`);
    } else {
      notifyWish("Không mở được cửa sổ đăng nhập Google. Thử tải lại trang hoặc mở bằng Chrome/Safari nhé!");
    }
  }
}

async function signOutForWish() {
  if (!window.shizuka29702Auth) return;
  try {
    closeEmojiPickerPopover();
    stopReadStateSync();
    clearAdminEmailsCache();
    wishState.readWishIds = loadReadWishIds(null);
    wishState.editingWishId = null;
    wishState.adminViewMode = "admin";
    wishState.adminSearchQuery = "";
    wishState.wallReadFilter = "all";
    wishState.selectedIcon = "";
    wishState.myWishesPage = 1;
    wishState.adminPage = 1;
    await window.shizuka29702Auth.signOut();
    updateCountdownUI();
    notifyWish("Đã đăng xuất tài khoản Google.");
  } catch (err) {
    console.error("Lỗi đăng xuất:", err);
  }
}

// ==================== GỬI MỚI / SỬA / XOÁ / DUYỆT (0 EXTRA READS) ====================
async function handleWishSubmit(e) {
  e.preventDefault();
  if (!wishState.user || wishState.isSubmitting || !window.shizuka29702Firestore) return;

  // Bẫy bot ẩn (honeypot)
  const hpVal = (document.getElementById("wish-hp-field")?.value || "").trim();
  if (hpVal !== "") {
    notifyWish("Đã ghi nhận lời chúc!");
    return;
  }

  // Cooldown 15s giữa 2 lần gửi đối với khách
  if (!wishState.isAdmin && !wishState.editingWishId) {
    const waitSec = getRemainingCooldownSec();
    if (waitSec > 0) {
      notifyWish(`Bạn chờ thêm ${waitSec} giây trước khi gửi tiếp lá thư mới nhé!`);
      return;
    }
  }

  const nameInput = document.getElementById("wish-author-input");
  const msgInput = document.getElementById("wish-message-input");
  const submitBtn = document.getElementById("wish-submit-btn");

  const authorName = (nameInput?.value || "").trim();
  const message = (msgInput?.value || "").trim();
  const cleanIcon = cleanWishIcon(wishState.selectedIcon);
  const chosenIcon = cleanIcon || EMPTY_ICON_PLACEHOLDER;

  if (!authorName) {
    notifyWish("Nhập tên hoặc biệt danh của mình nhé!");
    nameInput?.focus();
    return;
  }
  if (authorName.length > 40) {
    notifyWish("Tên hiển thị tối đa 40 ký tự!");
    return;
  }
  if (!message) {
    notifyWish("Bạn chưa viết lời chúc gửi cho Shi nè!");
    msgInput?.focus();
    return;
  }
  if (message.length > MAX_WISH_CHARS) {
    notifyWish(`Lời chúc tối đa ${MAX_WISH_CHARS} ký tự nhé!`);
    return;
  }

  closeEmojiPickerPopover();
  wishState.isSubmitting = true;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi...";
  }

  const db = window.shizuka29702Firestore;
  const now = firebase.firestore.FieldValue.serverTimestamp();
  const nowMs = Date.now();
  const nextStatus = wishState.isAdmin ? "approved" : "pending";

  try {
    const batch = db.batch();

    if (wishState.editingWishId) {
      const id = wishState.editingWishId;
      batch.update(db.collection("wish_cards").doc(id), {
        authorName,
        noteColor: wishState.selectedColor,
        icon: chosenIcon,
        status: nextStatus,
        isEdited: true,
        updatedAt: now
      });
      batch.update(db.collection("wish_contents").doc(id), {
        message,
        status: nextStatus,
        updatedAt: now
      });
      await batch.commit();

      const updateList = (arr) =>
        arr
          .map((w) =>
            w.id === id
              ? {
                  ...w,
                  authorName,
                  noteColor: wishState.selectedColor,
                  icon: cleanIcon,
                  status: nextStatus,
                  isEdited: true,
                  updatedAtMs: nowMs,
                  message
                }
              : w
          )
          .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));

      wishState.myWishes = updateList(wishState.myWishes);
      if (wishState.isAdmin) {
        wishState.adminWishes = updateList(wishState.adminWishes);
        wishState.approvedWishes = wishState.adminWishes.filter((w) => w.status === "approved");
        touchWallMeta(nowMs);
      } else {
        wishState.approvedWishes = wishState.approvedWishes.filter((w) => w.id !== id);
      }

      saveNickname(wishState.user.uid, authorName);
      saveCachedMessage(id, message, nowMs);
      clearApprovedCardsCache();
      wishState.editingWishId = null;
      wishState.selectedIcon = "";
      notifyWish(
        wishState.isAdmin
          ? "Đã cập nhật lời chúc thành công! 🎀"
          : "Đã lưu chỉnh sửa! Thư của bạn sẽ chờ Admin duyệt lại trước khi hiện lên tường nhé!"
      );
    } else {
      const newCardRef = db.collection("wish_cards").doc();
      batch.set(newCardRef, {
        uid: wishState.user.uid,
        authorName,
        noteColor: wishState.selectedColor,
        icon: chosenIcon,
        status: nextStatus,
        isEdited: false,
        createdAt: now,
        updatedAt: now
      });
      batch.set(db.collection("wish_contents").doc(newCardRef.id), {
        uid: wishState.user.uid,
        message,
        status: nextStatus,
        updatedAt: now
      });
      batch.set(db.collection("wish_emails").doc(newCardRef.id), {
        uid: wishState.user.uid,
        email: wishState.user.email || "",
        createdAt: now
      });
      await batch.commit();

      const newWishObj = {
        id: newCardRef.id,
        uid: wishState.user.uid,
        authorName,
        noteColor: wishState.selectedColor,
        icon: cleanIcon,
        status: nextStatus,
        isEdited: false,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
        message,
        email: wishState.user.email || ""
      };

      wishState.myWishes = [newWishObj, ...wishState.myWishes];
      if (wishState.isAdmin) {
        wishState.adminWishes = [newWishObj, ...wishState.adminWishes];
        wishState.approvedWishes = [newWishObj, ...wishState.approvedWishes];
        const emailCache = readAdminEmailsCache();
        emailCache[newCardRef.id] = wishState.user.email || "";
        saveAdminEmailsCache(emailCache);
        clearApprovedCardsCache();
        touchWallMeta(nowMs);
      } else {
        markLastSubmitNow();
      }

      saveNickname(wishState.user.uid, authorName);
      saveCachedMessage(newCardRef.id, message, nowMs);
      wishState.selectedIcon = "";
      wishState.myWishesPage = 1;
      wishState.adminPage = 1;
      notifyWish(
        wishState.isAdmin
          ? "Đã đăng lời chúc lên tường! 🎀"
          : "Đã gửi lời chúc! Thư đang chờ duyệt trước khi dán lên tường hẹn 00:00 ngày 24/12 nhé 💌"
      );
    }

    wishState.isSubmitting = false;
    renderWishesSection();
  } catch (err) {
    console.error("Lỗi lưu lời chúc:", err);
    wishState.isSubmitting = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = wishState.editingWishId ? "Lưu & Gửi duyệt lại" : "💌 Gửi lời chúc cho Shi";
    }
    if (err && err.code === "permission-denied") {
      notifyWish("Lời nhắn có từ ngữ chưa phù hợp hoặc tài khoản chưa thể gửi lúc này. Bạn chỉnh lại nhẹ nhàng hơn gửi Shi nhé!");
    } else {
      notifyWish("Có lỗi khi lưu lời chúc, bạn kiểm tra mạng hoặc thử lại nhé!");
    }
  }
}

function startEditWish(wishId) {
  const target =
    wishState.myWishes.find((w) => w.id === wishId) ||
    wishState.adminWishes.find((w) => w.id === wishId);
  if (!target) return;

  closeEmojiPickerPopover();
  wishState.editingWishId = target.id;
  wishState.selectedColor = NOTE_THEMES[target.noteColor] ? target.noteColor : "blush";
  wishState.selectedIcon = cleanWishIcon(target.icon);
  renderComposerCard();

  const nameInput = document.getElementById("wish-author-input");
  const msgInput = document.getElementById("wish-message-input");
  const counterEl = document.getElementById("wish-char-count");

  if (nameInput) nameInput.value = target.authorName || "";
  if (msgInput) msgInput.value = target.message || "";
  if (counterEl) counterEl.textContent = `${(target.message || "").length}/${MAX_WISH_CHARS}`;

  scrollSmoothToEl(document.getElementById("wish-composer-card"));
}

function cancelEditWish() {
  closeEmojiPickerPopover();
  wishState.editingWishId = null;
  wishState.selectedIcon = "";
  renderComposerCard();
}

async function deleteWishById(wishId) {
  if (!window.shizuka29702Firestore) return;
  if (!window.confirm("Bạn có chắc muốn xoá lời chúc này không?")) return;

  const db = window.shizuka29702Firestore;
  try {
    const batch = db.batch();
    batch.delete(db.collection("wish_cards").doc(wishId));
    batch.delete(db.collection("wish_contents").doc(wishId));
    batch.delete(db.collection("wish_emails").doc(wishId));
    await batch.commit();

    wishState.adminWishes = wishState.adminWishes.filter((w) => w.id !== wishId);
    wishState.approvedWishes = wishState.approvedWishes.filter((w) => w.id !== wishId);
    wishState.myWishes = wishState.myWishes.filter((w) => w.id !== wishId);
    removeCachedMessage(wishId);
    clearApprovedCardsCache();
    if (wishState.isAdmin) {
      const emailCache = readAdminEmailsCache();
      if (wishId in emailCache) {
        delete emailCache[wishId];
        saveAdminEmailsCache(emailCache);
      }
      touchWallMeta(Date.now());
    }
    if (wishState.editingWishId === wishId) wishState.editingWishId = null;
    notifyWish("Đã xoá lời chúc.");
    renderWishesSection();
  } catch (err) {
    console.error("Lỗi xoá lời chúc:", err);
    notifyWish("Không thể xoá lời chúc này.");
  }
}

async function adminPurgeUserWishes(uid, authorName) {
  if (!wishState.isAdmin || !window.shizuka29702Firestore || !uid) return;
  const targets = wishState.adminWishes.filter((w) => w.uid === uid);
  if (targets.length === 0) return;

  const label = authorName || "tài khoản này";
  if (!window.confirm(`Xoá sạch TOÀN BỘ ${targets.length} lời chúc của "${label}"? Thao tác này không thể hoàn tác.`)) {
    return;
  }

  const db = window.shizuka29702Firestore;
  try {
    for (let i = 0; i < targets.length; i += 100) {
      const chunk = targets.slice(i, i + 100);
      const batch = db.batch();
      chunk.forEach((w) => {
        batch.delete(db.collection("wish_cards").doc(w.id));
        batch.delete(db.collection("wish_contents").doc(w.id));
        batch.delete(db.collection("wish_emails").doc(w.id));
      });
      await batch.commit();
    }

    const removedIds = new Set(targets.map((w) => w.id));
    const emailCache = readAdminEmailsCache();
    targets.forEach((w) => {
      removeCachedMessage(w.id);
      delete emailCache[w.id];
    });
    saveAdminEmailsCache(emailCache);
    wishState.adminWishes = wishState.adminWishes.filter((w) => !removedIds.has(w.id));
    wishState.approvedWishes = wishState.approvedWishes.filter((w) => !removedIds.has(w.id));
    wishState.myWishes = wishState.myWishes.filter((w) => !removedIds.has(w.id));
    clearApprovedCardsCache();
    touchWallMeta(Date.now());
    if (wishState.editingWishId && removedIds.has(wishState.editingWishId)) {
      wishState.editingWishId = null;
    }

    notifyWish(`Đã dọn sạch ${targets.length} lời chúc của tài khoản này.`);
    renderWishesSection();
  } catch (err) {
    console.error("Lỗi xoá hàng loạt:", err);
    notifyWish("Không thể xoá hết lời chúc của tài khoản này.");
  }
}

async function adminChangeWishStatus(wishId, newStatus) {
  if (!wishState.isAdmin || !window.shizuka29702Firestore) return;
  const db = window.shizuka29702Firestore;
  const now = firebase.firestore.FieldValue.serverTimestamp();

  try {
    const batch = db.batch();
    batch.update(db.collection("wish_cards").doc(wishId), { status: newStatus, updatedAt: now });
    batch.update(db.collection("wish_contents").doc(wishId), { status: newStatus, updatedAt: now });
    await batch.commit();

    const nowMs = Date.now();
    wishState.adminWishes = wishState.adminWishes
      .map((w) => (w.id === wishId ? { ...w, status: newStatus, updatedAtMs: nowMs } : w))
      .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));
    wishState.approvedWishes = wishState.adminWishes.filter((w) => w.status === "approved");
    wishState.myWishes = wishState.user
      ? wishState.adminWishes.filter((w) => w.uid === wishState.user.uid)
      : [];

    clearApprovedCardsCache();
    touchWallMeta(nowMs);
    const labels = {
      approved: "Đã duyệt lời chúc lên tường! ✨",
      hidden: "Đã ẩn lời chúc khỏi tường công khai.",
      pending: "Đã chuyển về mục chờ duyệt."
    };
    notifyWish(labels[newStatus] || "Đã cập nhật trạng thái.");
    renderWishesSection();
  } catch (err) {
    console.error("Lỗi cập nhật trạng thái:", err);
    notifyWish("Không thể cập nhật trạng thái.");
  }
}

// ==================== RENDER GIAO DIỆN ====================
function renderWishesSection() {
  updateCountdownUI();

  const setupNotice = document.getElementById("wish-setup-notice");
  const mainContent = document.getElementById("wish-main-content");

  if (!window.shizuka29702FirebaseReady) {
    setupNotice?.classList.remove("hidden");
    mainContent?.classList.add("hidden");
    return;
  }

  setupNotice?.classList.add("hidden");
  mainContent?.classList.remove("hidden");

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
      <div class="rounded-[2rem] bg-white border border-pastelPink/60 shadow-pastel p-6 sm:p-7 text-center space-y-3.5 max-w-2xl mx-auto">
        <p class="text-xs sm:text-sm font-semibold text-cocoaLight leading-relaxed">
          Bạn có điều gì muốn nhắn nhủ gửi đến Shizuka không? Hãy để lại một mảnh giấy nhỏ để cùng tạo nên thật nhiều bất ngờ ấm áp vào đêm 24/12 nhé! 🎀
        </p>
        <button id="inline-write-cta" type="button"
          class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-roseWarm hover:bg-roseDeep text-white font-display font-bold text-sm shadow-pastel hover:shadow-pastelHover transition-all cursor-pointer">
          <span>✏️</span>
          <span>Viết lời chúc gửi Shi</span>
        </button>
      </div>
    `;
    document.getElementById("inline-write-cta")?.addEventListener("click", openLoginModal);
    return;
  }

  mountNativeEmojiPicker();

  const isEditing = Boolean(wishState.editingWishId);
  const savedNick = loadSavedNickname(wishState.user.uid);
  const defaultName = isEditing ? "" : savedNick;

  const colorButtonsHTML = Object.entries(NOTE_THEMES)
    .map(([key, theme]) => {
      const selected = wishState.selectedColor === key;
      return `
        <button type="button" data-note-color="${key}"
          style="background-image: ${theme.bgCss};"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${theme.borderClass} ${
            selected ? "ring-2 ring-roseWarm scale-105 text-cocoa" : "opacity-80 hover:opacity-100 text-cocoaLight"
          }">
          <span class="w-2.5 h-2.5 rounded-full border border-black/10" style="background:${theme.dotColor};"></span>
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
              <span class="font-display font-bold text-sm text-cocoa truncate">${escapeWishHTML(wishState.user.displayName || "Người gửi")}</span>
              ${wishState.isAdmin
                ? `<span class="inline-flex items-center justify-center px-2.5 pt-[5px] pb-[4px] rounded-full bg-roseWarm text-white text-[10px] font-extrabold leading-none">👑 ADMIN</span>`
                : `<span class="px-2.5 py-0.5 rounded-full bg-blushSoft text-roseWarm text-[10px] font-extrabold">Đã xác thực Google</span>`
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
          <span>Bạn đang chỉnh sửa lời chúc. Sau khi lưu, lời chúc sẽ quay lại bước chờ duyệt trước khi hiện lại trên tường nhé!</span>
          <button id="wish-cancel-edit-btn" type="button" class="shrink-0 underline hover:text-amber-950">Huỷ sửa</button>
        </div>
      ` : ""}

      <form id="wish-form" class="space-y-4">
        <input id="wish-hp-field" type="text" name="website_url" tabindex="-1" autocomplete="off" aria-hidden="true"
          style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;" />

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="space-y-1.5">
            <label for="wish-author-input" class="block text-xs font-extrabold text-cocoa">
              Tên / Biệt danh của bạn <span class="text-roseWarm">*</span>
            </label>
            <input id="wish-author-input" type="text" maxlength="40" required
              value="${escapeWishHTML(defaultName)}"
              placeholder="Viết biệt danh hoặc tên cho Shi dễ nhận ra bạn nhé..."
              class="w-full px-4 py-2.5 rounded-2xl bg-blush border border-pastelPink/70 text-sm font-semibold text-cocoa placeholder:text-cocoaLight/60 focus:outline-none focus:border-roseWarm focus:bg-white transition-colors" />
            <p class="text-[11px] text-cocoaLight">
              Tên này sẽ hiện công khai trên tường — bạn có thể dùng biệt danh thay cho tên thật Google nhé.
            </p>
          </div>

          <div class="space-y-1.5">
            <span class="block text-xs font-extrabold text-cocoa">
              Emoji <span class="font-semibold text-cocoaLight">(không bắt buộc)</span>
            </span>
            <div class="flex items-center gap-2">
              <button id="wish-icon-trigger" type="button"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blush hover:bg-blushSoft border border-pastelPink/70 hover:border-roseWarm transition-colors cursor-pointer">
              </button>
              <button id="wish-icon-clear-btn" type="button" title="Bỏ emoji"
                class="hidden items-center gap-1 px-3 py-2.5 rounded-2xl bg-blushSoft hover:bg-pastelPink/50 text-cocoaLight hover:text-cocoa text-xs font-extrabold transition-colors cursor-pointer">
                <span>✕</span>
                <span>Bỏ</span>
              </button>
            </div>
          </div>
        </div>

        <div class="space-y-1.5">
          <span class="block text-xs font-extrabold text-cocoa">Chọn màu lá thư</span>
          <div class="flex flex-wrap items-center gap-1.5" id="wish-color-picker">
            ${colorButtonsHTML}
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label for="wish-message-input" class="block text-xs font-extrabold text-cocoa">
              Lời chúc gửi đến Shizuka <span class="text-roseWarm">*</span>
            </label>
            <span id="wish-char-count" class="text-[11px] font-bold text-cocoaLight">0/${MAX_WISH_CHARS}</span>
          </div>
          <textarea id="wish-message-input" rows="5" maxlength="${MAX_WISH_CHARS}" required
            placeholder="Viết những điều thật ấm áp gửi đến Shizuka nhé... 🎀"
            class="w-full px-4 py-3 rounded-2xl bg-blush border border-pastelPink/70 text-sm text-cocoa placeholder:text-cocoaLight/60 focus:outline-none focus:border-roseWarm focus:bg-white transition-colors resize-y leading-relaxed"></textarea>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p class="text-[11px] text-cocoaLight leading-snug">
            🛡️ Lời chúc sẽ được giữ bí mật đến đúng <strong>00:00 ngày 24/12</strong>. Mọi lời chúc mới hoặc sau khi chỉnh sửa đều qua bước duyệt lại để giữ góc nhỏ của Shi luôn tích cực.
          </p>
          <div class="flex items-center gap-2 shrink-0">
            ${isEditing ? `
              <button id="wish-cancel-edit-btn-2" type="button"
                class="px-4 py-2.5 rounded-2xl bg-blushSoft hover:bg-pastelPink/50 text-cocoa text-xs sm:text-sm font-bold transition-colors">
                Huỷ
              </button>
            ` : ""}
            <button id="wish-submit-btn" type="submit"
              class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-roseWarm hover:bg-roseDeep disabled:opacity-60 text-white font-display font-bold text-sm shadow-pastel transition-all cursor-pointer">
              ${isEditing ? "Lưu & Gửi duyệt lại" : "💌 Gửi lời chúc cho Shi"}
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
    if (counterEl) counterEl.textContent = `${msgInput.value.length}/${MAX_WISH_CHARS}`;
  });

  updateSelectedEmojiTriggerUI();
  const triggerBtn = document.getElementById("wish-icon-trigger");
  triggerBtn?.addEventListener("click", () => openEmojiPickerPopover(triggerBtn));
  document.getElementById("wish-icon-clear-btn")?.addEventListener("click", () => {
    selectWishEmoji("");
    closeEmojiPickerPopover();
  });

  container.querySelectorAll("[data-note-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      wishState.selectedColor = btn.dataset.noteColor;
      container.querySelectorAll("[data-note-color]").forEach((b) => {
        const active = b.dataset.noteColor === wishState.selectedColor;
        b.classList.toggle("ring-2", active);
        b.classList.toggle("ring-roseWarm", active);
        b.classList.toggle("scale-105", active);
        b.classList.toggle("text-cocoa", active);
        b.classList.toggle("opacity-80", !active);
        b.classList.toggle("text-cocoaLight", !active);
      });
    });
  });
}

// ==================== BẢNG KIỂM DUYỆT RIÊNG CHO ADMIN ====================
function getFilteredAdminWishes() {
  const byStatus =
    wishState.adminFilter === "all"
      ? wishState.adminWishes
      : wishState.adminWishes.filter((w) => w.status === wishState.adminFilter);

  const q = normalizeVietnamese(wishState.adminSearchQuery);
  if (!q) return byStatus;

  return byStatus.filter(
    (w) =>
      normalizeVietnamese(w.authorName).includes(q) ||
      normalizeVietnamese(w.email).includes(q) ||
      normalizeVietnamese(w.message).includes(q)
  );
}

function renderAdminListArea() {
  const panel = document.getElementById("wish-admin-panel");
  const listArea = document.getElementById("wish-admin-list-area");
  if (!panel || !listArea) return;

  const uidCounts = new Map();
  wishState.adminWishes.forEach((w) => {
    if (w.uid) uidCounts.set(w.uid, (uidCounts.get(w.uid) || 0) + 1);
  });

  const list = getFilteredAdminWishes();
  const pageSize = getAdminWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  if (wishState.adminPage > totalPages) wishState.adminPage = totalPages;
  if (wishState.adminPage < 1) wishState.adminPage = 1;

  const pageItems = list.slice((wishState.adminPage - 1) * pageSize, wishState.adminPage * pageSize);

  const searchCountEl = document.getElementById("wish-admin-search-count");
  if (searchCountEl) {
    if (wishState.adminSearchQuery.trim()) {
      searchCountEl.textContent = `Tìm thấy ${list.length} kết quả`;
      searchCountEl.classList.remove("hidden");
    } else {
      searchCountEl.textContent = "";
      searchCountEl.classList.add("hidden");
    }
  }

  if (list.length === 0) {
    const hasQuery = Boolean(wishState.adminSearchQuery.trim());
    listArea.innerHTML = `
      <div class="rounded-2xl bg-blush p-6 text-center text-xs sm:text-sm font-semibold text-cocoaLight space-y-2">
        <p>
          ${hasQuery
            ? `Không tìm thấy lời chúc nào khớp với “${escapeWishHTML(wishState.adminSearchQuery)}” trong mục này.`
            : (wishState.adminFilter === "pending"
              ? "Tuyệt vời! Hiện không có lời chúc nào đang chờ duyệt cả 🎀"
              : "Chưa có lời chúc nào trong mục này.")}
        </p>
        ${hasQuery && wishState.adminFilter !== "all" ? `
          <button id="wish-admin-search-in-all" type="button"
            class="px-3.5 py-1.5 rounded-full bg-white border border-pastelPink/70 hover:bg-blushSoft text-roseWarm text-xs font-extrabold cursor-pointer">
            Tìm trong mục Tất cả
          </button>
        ` : ""}
      </div>
    `;
    document.getElementById("wish-admin-search-in-all")?.addEventListener("click", () => {
      wishState.adminFilter = "all";
      wishState.adminPage = 1;
      renderAdminPanel();
    });
    return;
  }

  listArea.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 items-stretch">
      ${pageItems.map((w) => {
        const sameUserCount = w.uid ? (uidCounts.get(w.uid) || 0) : 0;
        const isOwnAdminWish = wishState.user && w.uid === wishState.user.uid;
        const statusBadge =
          w.status === "approved"
            ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold shrink-0">Đã duyệt</span>`
            : (w.status === "hidden"
              ? `<span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-300 text-[10px] font-extrabold shrink-0">Đã ẩn</span>`
              : `<span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 text-[10px] font-extrabold shrink-0">Chờ duyệt${w.isEdited ? " (Mới sửa)" : ""}</span>`);

        return `
          <div class="rounded-2xl bg-blush/80 border border-pastelPink/60 p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 min-w-0">
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <div class="flex items-center gap-1.5 min-w-0">
                  ${w.icon ? renderWishEmojiHTML(w.icon, "text-base shrink-0") : ""}
                  <span class="font-display font-bold text-sm text-cocoa truncate max-w-[140px]">${escapeWishHTML(w.authorName)}</span>
                  ${statusBadge}
                </div>
                <span class="text-[11px] font-bold text-cocoaLight shrink-0">📅 ${formatWishDate(w)}</span>
              </div>

              <p class="text-[11px] text-cocoaLight truncate" title="${escapeWishHTML(w.email || "chưa có email")}">
                🔒 ${escapeWishHTML(w.email || "chưa có email")}
              </p>

              <div class="bg-white rounded-xl p-3 border border-pastelPink/40 space-y-1">
                <p class="text-xs sm:text-sm text-cocoa whitespace-pre-line break-words leading-relaxed line-clamp-4">${escapeWishHTML(w.message)}</p>
                ${(w.message || "").length > 160 ? `
                  <button type="button" data-admin-read="${w.id}" class="text-[11px] font-extrabold text-roseWarm hover:underline">
                    Đọc trọn bài (${w.message.length} ký tự) →
                  </button>
                ` : ""}
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-end gap-1.5 pt-0.5">
              ${w.status !== "approved" ? `
                <button type="button" data-admin-approve="${w.id}"
                  class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors">
                  Duyệt
                </button>
              ` : ""}
              ${w.status !== "hidden" ? `
                <button type="button" data-admin-hide="${w.id}"
                  class="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-extrabold transition-colors">
                  Ẩn
                </button>
              ` : ""}
              <button type="button" data-admin-delete="${w.id}"
                class="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-extrabold transition-colors">
                Xoá
              </button>
              ${sameUserCount > 1 && !isOwnAdminWish ? `
                <button type="button" data-admin-purge-uid="${escapeWishHTML(w.uid)}" data-admin-purge-name="${escapeWishHTML(w.authorName)}"
                  class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition-colors">
                  Xoá cả ${sameUserCount} thư nick này
                </button>
              ` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>
    <div id="wish-admin-pagination" class="pt-3.5 flex items-center justify-center"></div>
  `;

  listArea.querySelectorAll("[data-admin-read]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = wishState.adminWishes.find((w) => w.id === btn.dataset.adminRead);
      if (target) openWishReaderModal(target, undefined, "admin");
    });
  });
  listArea.querySelectorAll("[data-admin-approve]").forEach((btn) => {
    btn.addEventListener("click", () => adminChangeWishStatus(btn.dataset.adminApprove, "approved"));
  });
  listArea.querySelectorAll("[data-admin-hide]").forEach((btn) => {
    btn.addEventListener("click", () => adminChangeWishStatus(btn.dataset.adminHide, "hidden"));
  });
  listArea.querySelectorAll("[data-admin-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deleteWishById(btn.dataset.adminDelete));
  });
  listArea.querySelectorAll("[data-admin-purge-uid]").forEach((btn) => {
    btn.addEventListener("click", () =>
      adminPurgeUserWishes(btn.dataset.adminPurgeUid, btn.dataset.adminPurgeName)
    );
  });

  renderWishPagination({
    containerEl: document.getElementById("wish-admin-pagination"),
    currentPage: wishState.adminPage,
    totalPages,
    prefix: "shi-admin",
    onPageChange: (p) => {
      wishState.adminPage = p;
      renderAdminListArea();
      scrollToSectionIfNeeded(panel);
    }
  });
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
    { key: "pending", label: `Chờ duyệt (${counts.pending})` },
    { key: "approved", label: `Đã duyệt (${counts.approved})` },
    { key: "hidden", label: `Đã ẩn (${counts.hidden})` },
    { key: "all", label: `Tất cả (${counts.all})` }
  ];

  const viewModes = [
    { key: "admin", label: "Admin" },
    { key: "guest_before", label: "Khách (Trước)" },
    { key: "guest_after", label: "Khách (Sau)" }
  ];

  const previewBannerHTML =
    wishState.adminViewMode === "guest_before"
      ? `<div class="rounded-2xl bg-blushSoft border border-pastelPink/80 px-3.5 py-2 text-[11px] sm:text-xs font-bold text-cocoa">
          Đang mô phỏng <strong>Tường (Trước 24/12)</strong> — kéo xuống tường để xem các tờ note đang bị khoá mờ, ẩn toàn bộ email và nút Admin.
        </div>`
      : wishState.adminViewMode === "guest_after"
        ? `<div class="rounded-2xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-[11px] sm:text-xs font-bold text-emerald-900">
            Đang mô phỏng <strong>Tường (Từ 00:00 ngày 24/12)</strong> — kéo xuống bấm vào từng tờ note để đọc thử; email, tên Google thật và nút Admin đều được ẩn hoàn toàn.
          </div>`
        : "";

  panel.innerHTML = `
    <div class="rounded-[2rem] bg-white border-2 border-roseWarm/60 shadow-pastelHover p-4 sm:p-5 lg:p-6 space-y-3.5">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div>
          <span class="inline-flex items-center justify-center px-3 pt-[5px] pb-[4px] rounded-full bg-roseWarm text-white text-[10px] sm:text-[11px] font-extrabold leading-none">
            👑 CHẾ ĐỘ KIỂM DUYỆT ADMIN
          </span>
          <h3 class="font-display text-lg sm:text-xl font-bold text-cocoa mt-1.5">
            Hòm thư chờ duyệt cho Shizuka
          </h3>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          ${viewModes.map((m) => `
            <button type="button" data-admin-view-mode="${m.key}"
              class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-colors cursor-pointer ${
                wishState.adminViewMode === m.key
                  ? "bg-roseWarm text-white border-roseWarm shadow-sm"
                  : "bg-blushSoft hover:bg-pastelPink/50 text-roseDeep border-pastelPink/60"
              }">
              ${m.label}
            </button>
          `).join("")}
          <button id="wish-admin-refresh" type="button"
            class="px-3 py-1.5 rounded-xl bg-blush hover:bg-blushSoft text-cocoa border border-pastelPink/60 text-xs font-extrabold transition-colors cursor-pointer">
            Làm mới
          </button>
        </div>
      </div>

      ${previewBannerHTML}

      <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 pastel-scroll">
          ${tabs.map((t) => `
            <button type="button" data-admin-filter="${t.key}"
              class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                wishState.adminFilter === t.key
                  ? "bg-roseWarm text-white border-roseWarm shadow-sm"
                  : "bg-blush text-cocoa border-pastelPink/60 hover:bg-blushSoft"
              }">
              ${t.label}
            </button>
          `).join("")}
        </div>

        <div class="flex items-center gap-2 w-full md:w-72 shrink-0">
          <div class="relative flex-1">
            <input id="wish-admin-search-input" type="text"
              value="${escapeWishHTML(wishState.adminSearchQuery)}"
              placeholder="Tìm tên, Gmail hoặc nội dung..."
              class="w-full pl-3.5 pr-8 py-1.5 rounded-full bg-blush border border-pastelPink/60 text-xs font-semibold text-cocoa placeholder:text-cocoaLight/65 focus:outline-none focus:border-roseWarm focus:bg-white transition-colors" />
            <button id="wish-admin-search-clear" type="button" aria-label="Xoá tìm kiếm"
              class="${wishState.adminSearchQuery ? "" : "hidden"} absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-blushSoft hover:bg-pastelPink/50 text-cocoaLight text-[10px] font-extrabold flex items-center justify-center cursor-pointer">
              ✕
            </button>
          </div>
          <span id="wish-admin-search-count" class="hidden text-[11px] font-extrabold text-roseWarm shrink-0"></span>
        </div>
      </div>

      <div id="wish-admin-list-area"></div>
    </div>
  `;

  document.getElementById("wish-admin-refresh")?.addEventListener("click", () => loadWishesData(true));

  panel.querySelectorAll("[data-admin-view-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prevTop = panel.getBoundingClientRect().top;
      const nextMode = btn.dataset.adminViewMode;
      wishState.adminViewMode = nextMode;
      if (nextMode === "guest_before") wishState.wallReadFilter = "all";
      updateCountdownUI();
      renderAdminPanel();
      renderPublicWall();
      const delta = panel.getBoundingClientRect().top - prevTop;
      if (Math.abs(delta) > 1) {
        window.scrollBy(0, delta);
      }
      if (nextMode === "guest_after") {
        launchUnlockConfetti();
      }
    });
  });

  panel.querySelectorAll("[data-admin-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      wishState.adminFilter = btn.dataset.adminFilter;
      wishState.adminPage = 1;
      renderAdminPanel();
    });
  });

  const adminSearchInput = document.getElementById("wish-admin-search-input");
  const adminSearchClear = document.getElementById("wish-admin-search-clear");

  adminSearchInput?.addEventListener("input", (e) => {
    wishState.adminSearchQuery = e.target.value || "";
    wishState.adminPage = 1;
    adminSearchClear?.classList.toggle("hidden", !wishState.adminSearchQuery);
    renderAdminListArea();
  });

  adminSearchClear?.addEventListener("click", () => {
    wishState.adminSearchQuery = "";
    wishState.adminPage = 1;
    if (adminSearchInput) {
      adminSearchInput.value = "";
      adminSearchInput.focus();
    }
    adminSearchClear.classList.add("hidden");
    renderAdminListArea();
  });

  renderAdminListArea();
}

// ==================== LỜI CHÚC BẠN ĐÃ GỬI (DESKTOP 3x2 | MOBILE 1x3) ====================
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

  const pageItems = wishState.myWishes.slice((wishState.myWishesPage - 1) * pageSize, wishState.myWishesPage * pageSize);

  panel.innerHTML = `
    <div class="rounded-[2rem] bg-white border border-pastelPink/60 shadow-sm p-4 sm:p-5 lg:p-6 space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="font-display text-base sm:text-lg font-bold text-cocoa flex items-center gap-2">
          <span>📝</span> Lời chúc của bạn (${wishState.myWishes.length})
        </h3>
        <span class="text-[11px] font-bold text-cocoaLight">Chỉ mình bạn được quyền chỉnh sửa lời chúc của mình</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 items-stretch">
        ${pageItems.map((w) => {
          const theme = NOTE_THEMES[w.noteColor] || NOTE_THEMES.blush;
          const statusHTML =
            w.status === "approved"
              ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold shrink-0">Đã duyệt</span>`
              : (w.status === "hidden"
                ? `<span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-300 text-[10px] font-extrabold shrink-0">Đang ẩn</span>`
                : `<span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 text-[10px] font-extrabold shrink-0">Chờ duyệt${w.isEdited ? " lại" : ""}</span>`);

          return `
            <div style="background-image: ${theme.bgCss};" class="rounded-2xl border p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 ${theme.borderClass}">
              <div class="space-y-1.5 min-w-0">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="inline-flex items-center gap-1.5 font-display font-bold text-sm ${theme.accentClass} min-w-0 max-w-[165px]">
                    ${w.icon ? renderWishEmojiHTML(w.icon, "text-base shrink-0") : ""}
                    <span class="truncate">${escapeWishHTML(w.authorName)}</span>
                  </span>
                  ${statusHTML}
                </div>

                <p class="text-xs sm:text-sm text-cocoa whitespace-pre-line break-words leading-relaxed line-clamp-4 cursor-pointer" data-my-read="${w.id}">${escapeWishHTML(w.message)}</p>
              </div>

              <div class="flex items-center justify-between gap-2 pt-2 border-t border-black/5">
                <span class="text-[11px] font-bold text-cocoaLight shrink-0">📅 ${formatWishDate(w)}</span>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-my-read="${w.id}"
                    class="px-2.5 py-1 rounded-xl bg-white/90 hover:bg-white text-cocoa border border-black/10 text-[11px] font-extrabold">
                    Xem ngay
                  </button>
                  <button type="button" data-my-edit="${w.id}"
                    class="px-2.5 py-1 rounded-xl bg-white/90 hover:bg-blushSoft text-roseWarm border border-pastelPink/70 text-[11px] font-extrabold">
                    Sửa lại
                  </button>
                  <button type="button" data-my-delete="${w.id}"
                    class="px-2.5 py-1 rounded-xl bg-white/90 hover:bg-rose-50 text-rose-600 border border-rose-200 text-[11px] font-extrabold">
                    Xoá đi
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

  panel.querySelectorAll("[data-my-read]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = wishState.myWishes.find((w) => w.id === el.dataset.myRead);
      if (target) openWishReaderModal(target, undefined, "my");
    });
  });
  panel.querySelectorAll("[data-my-edit]").forEach((btn) => {
    btn.addEventListener("click", () => startEditWish(btn.dataset.myEdit));
  });
  panel.querySelectorAll("[data-my-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deleteWishById(btn.dataset.myDelete));
  });

  renderWishPagination({
    containerEl: document.getElementById("wish-my-pagination"),
    currentPage: wishState.myWishesPage,
    totalPages,
    prefix: "shi-my",
    onPageChange: (p) => {
      wishState.myWishesPage = p;
      renderMyWishesPanel();
      scrollToSectionIfNeeded(panel);
    }
  });
}

// ==================== TƯỜNG GIẤY NOTE CÔNG KHAI (CÓ LỌC CHƯA ĐỌC / ĐÃ ĐỌC TỪ 24/12) ====================
function getWallSearchMatches() {
  const q = normalizeVietnamese(wishState.searchQuery);
  if (!q) return wishState.approvedWishes;
  return wishState.approvedWishes.filter((w) => normalizeVietnamese(w.authorName).includes(q));
}

function getFilteredPublicWishes() {
  const base = getWallSearchMatches();
  if (!canViewerReadPublicWall() || wishState.wallReadFilter === "all") return base;
  if (wishState.wallReadFilter === "unread") {
    return base.filter((w) => !wishState.readWishIds.has(w.id));
  }
  if (wishState.wallReadFilter === "read") {
    return base.filter((w) => wishState.readWishIds.has(w.id));
  }
  return base;
}

function ensureWallReadFilterBar(gridEl) {
  let bar = document.getElementById("wish-wall-read-filters");
  if (!bar && gridEl && gridEl.parentNode) {
    bar = document.createElement("div");
    bar.id = "wish-wall-read-filters";
    gridEl.parentNode.insertBefore(bar, gridEl);
  }
  return bar;
}

function renderPublicWall() {
  const countEl = document.getElementById("wish-wall-count");
  const gridEl = document.getElementById("wish-wall-grid");
  const paginationEl = document.getElementById("wish-wall-pagination");
  if (!gridEl) return;

  gridEl.className = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 pt-2";

  const totalApproved = wishState.approvedWishes.length;
  const isUnlockedForViewer = canViewerReadPublicWall();
  const readCount = wishState.approvedWishes.filter((w) => wishState.readWishIds.has(w.id)).length;
  const unreadCount = Math.max(0, totalApproved - readCount);
  const filtered = getFilteredPublicWishes();

  const filterBar = ensureWallReadFilterBar(gridEl);
  if (filterBar) {
    if (isUnlockedForViewer && totalApproved > 0) {
      const readTabs = [
        { key: "all", label: `Tất cả (${totalApproved})` },
        { key: "unread", label: `Chưa đọc (${unreadCount})` },
        { key: "read", label: `Đã đọc (${readCount})` }
      ];
      filterBar.className = "flex flex-wrap items-center justify-between gap-2.5";
      filterBar.innerHTML = `
        <div class="flex items-center gap-1.5 flex-wrap">
          ${readTabs.map((t) => `
            <button type="button" data-wall-read-filter="${t.key}"
              class="px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                wishState.wallReadFilter === t.key
                  ? "bg-roseWarm text-white border-roseWarm shadow-sm"
                  : "bg-white text-cocoa border-pastelPink/60 hover:bg-blushSoft"
              }">
              ${t.label}
            </button>
          `).join("")}
        </div>
        <span class="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] sm:text-xs font-extrabold text-emerald-700">
          ✓ Đã đọc ${readCount} / ${totalApproved} thư
        </span>
      `;
      filterBar.querySelectorAll("[data-wall-read-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          wishState.wallReadFilter = btn.dataset.wallReadFilter;
          wishState.wallPage = 1;
          renderPublicWall();
        });
      });
    } else {
      filterBar.className = "hidden";
      filterBar.innerHTML = "";
    }
  }

  if (countEl) {
    countEl.textContent =
      wishState.searchQuery || (isUnlockedForViewer && wishState.wallReadFilter !== "all")
        ? `Hiện ${filtered.length} / ${totalApproved} lời chúc`
        : `${totalApproved} lời chúc`;
  }

  if (wishState.isLoading && totalApproved === 0) {
    gridEl.innerHTML = `
      <div class="col-span-full rounded-3xl bg-white border border-pastelPink/60 p-10 text-center space-y-2">
        <div class="text-2xl animate-pulse">💌</div>
        <p class="text-sm font-bold text-cocoaLight">Đang mở tường giấy note gửi Shi...</p>
      </div>
    `;
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  if (wishState.loadError && totalApproved === 0) {
    gridEl.innerHTML = `
      <div class="col-span-full rounded-3xl bg-white border border-pastelPink/60 p-8 text-center space-y-3">
        <p class="text-sm font-bold text-cocoa">Mạng hơi chậm nên chưa tải được tường lời chúc.</p>
        <button id="wall-retry-btn" type="button"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-roseWarm hover:bg-roseDeep text-white text-xs font-extrabold transition-colors cursor-pointer">
          Tải lại tường note
        </button>
      </div>
    `;
    document.getElementById("wall-retry-btn")?.addEventListener("click", () => loadWishesData(true));
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  if (totalApproved === 0) {
    gridEl.innerHTML = `
      <div class="col-span-full rounded-3xl bg-white border border-dashed border-pastelPink p-10 text-center space-y-2">
        <div class="text-3xl">🎀</div>
        <h4 class="font-display text-base sm:text-lg font-bold text-cocoa">Góc nhỏ đang chờ lá thư đầu tiên!</h4>
        <p class="text-xs sm:text-sm text-cocoaLight">Bấm nút <strong>Viết lời chúc gửi Shi</strong> phía trên để trở thành người đầu tiên gửi lời chúc đến Shizuka nhé.</p>
      </div>
    `;
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  if (filtered.length === 0) {
    let emptyHTML = "";
    if (wishState.searchQuery) {
      emptyHTML = `
        <p class="text-sm font-bold text-cocoa">Không tìm thấy người gửi nào khớp với “${escapeWishHTML(wishState.searchQuery)}”</p>
        <p class="text-xs text-cocoaLight">Thử gõ tên ngắn hơn hoặc chuyển sang mục Tất cả nhé.</p>
      `;
    } else if (isUnlockedForViewer && wishState.wallReadFilter === "unread") {
      emptyHTML = `
        <p class="text-sm font-bold text-cocoa">Tuyệt vời! Bạn đã đọc hết toàn bộ ${totalApproved} lời chúc rồi 🎉</p>
        <button type="button" id="wall-reset-read-filter"
          class="mt-1 inline-flex items-center px-4 py-1.5 rounded-full bg-blushSoft hover:bg-pastelPink/50 text-roseWarm text-xs font-extrabold transition-colors cursor-pointer">
          Xem lại tất cả lời chúc
        </button>
      `;
    } else {
      emptyHTML = `
        <p class="text-sm font-bold text-cocoa">Chưa có lời chúc nào trong mục Đã đọc.</p>
        <button type="button" id="wall-reset-read-filter"
          class="mt-1 inline-flex items-center px-4 py-1.5 rounded-full bg-blushSoft hover:bg-pastelPink/50 text-roseWarm text-xs font-extrabold transition-colors cursor-pointer">
          Quay lại tất cả lời chúc
        </button>
      `;
    }

    gridEl.innerHTML = `
      <div class="col-span-full rounded-3xl bg-white border border-pastelPink/60 p-8 text-center space-y-2">
        ${emptyHTML}
      </div>
    `;
    document.getElementById("wall-reset-read-filter")?.addEventListener("click", () => {
      wishState.wallReadFilter = "all";
      wishState.wallPage = 1;
      renderPublicWall();
    });
    if (paginationEl) paginationEl.innerHTML = "";
    return;
  }

  const pageSize = getWishesPageSize();
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (wishState.wallPage > totalPages) wishState.wallPage = totalPages;
  if (wishState.wallPage < 1) wishState.wallPage = 1;

  const pageItems = filtered.slice((wishState.wallPage - 1) * pageSize, wishState.wallPage * pageSize);

  gridEl.innerHTML = pageItems.map((w) => {
    const theme = NOTE_THEMES[w.noteColor] || NOTE_THEMES.blush;
    const tilt = getNoteTiltDeg(w.id);
    const isAdminRealView = wishState.isAdmin && wishState.adminViewMode === "admin";
    const loadedPreview = w.message || getCachedMessage(w.id, w.updatedAtMs);
    const isRead = isUnlockedForViewer && wishState.readWishIds.has(w.id);

    let bodyHTML = "";
    if (!isUnlockedForViewer) {
      bodyHTML = `
        <div class="py-2 space-y-2 flex-1 flex flex-col justify-center">
          <div class="space-y-1.5 opacity-80">
            <div class="locked-shimmer-line w-11/12"></div>
            <div class="locked-shimmer-line w-4/5"></div>
            <div class="locked-shimmer-line w-3/5"></div>
          </div>
          <div class="pt-0.5">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 border border-black/5 text-[10px] sm:text-[11px] font-extrabold text-cocoaLight">
              <span>🔒</span>
              <span>Unlock 00:00 - 24/12</span>
            </span>
          </div>
        </div>
      `;
    } else if (isAdminRealView && loadedPreview) {
      bodyHTML = `
        <div class="space-y-1.5 flex-1">
          <p class="text-xs sm:text-sm text-cocoa whitespace-pre-line break-words leading-relaxed line-clamp-3">“${escapeWishHTML(loadedPreview)}”</p>
          <div class="flex flex-wrap items-center justify-between gap-x-1 gap-y-0.5">
            <span class="inline-block text-[9.5px] sm:text-[11px] font-extrabold ${theme.accentClass} opacity-85 whitespace-nowrap">
              Chạm để đọc toàn bộ →
            </span>
            ${isRead ? `<span class="text-[9px] sm:text-[10px] font-extrabold text-emerald-700 shrink-0 whitespace-nowrap">✓ Đã đọc</span>` : ""}
          </div>
        </div>
      `;
    } else {
      bodyHTML = `
        <div class="flex-1 flex flex-col">
          <div class="flex-1 flex items-center justify-center pt-1 pb-4">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 border border-black/5 text-xs font-extrabold ${theme.accentClass} shadow-sm">
              <span>${isRead ? "Đọc lại thư" : "Chạm để mở thư"}</span>
            </span>
          </div>
          ${isRead
            ? `<span class="inline-flex items-center gap-1 text-[9.5px] sm:text-[11px] font-extrabold text-emerald-700/90">✓ Đã đọc</span>`
            : `<span class="text-left text-[10px] sm:text-[11px] font-semibold text-cocoaLight/80">Lời chúc đã sẵn sàng để đọc</span>`
          }
        </div>
      `;
    }

    return `
      <article
        data-wall-card="${w.id}"
        style="--note-tilt: ${tilt}deg; --note-bg: ${theme.bgCss};"
        class="sticky-note-card ${isRead ? "wish-card-read" : ""} relative rounded-[1.4rem] border p-4 pt-5 shadow-pastel hover:shadow-pastelHover flex flex-col justify-between gap-3 cursor-pointer ${theme.borderClass}">
        <span class="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full ${theme.tapeClass} shadow-sm pointer-events-none"></span>

        <div class="flex items-start justify-between gap-1.5">
          <div class="min-w-0">
            <h3 class="font-display font-bold text-sm ${theme.accentClass} truncate">
              ${escapeWishHTML(w.authorName)}
            </h3>
            <p class="text-[10px] sm:text-[11px] font-bold text-cocoaLight/80">${formatWishDate(w)}</p>
          </div>
          ${w.icon ? renderWishEmojiHTML(w.icon, "text-lg shrink-0") : ""}
        </div>

        ${bodyHTML}

        ${isAdminRealView ? `
          <div class="flex items-center justify-end gap-1.5 pt-2 border-t border-black/5" data-stop-card-click>
            <button type="button" data-wall-hide="${w.id}"
              class="px-2 py-0.5 rounded-lg bg-white/90 hover:bg-slate-100 text-slate-700 border border-slate-300 text-[10px] font-extrabold">
              Ẩn
            </button>
            <button type="button" data-wall-delete="${w.id}"
              class="px-2 py-0.5 rounded-lg bg-white/90 hover:bg-rose-50 text-rose-600 border border-rose-200 text-[10px] font-extrabold">
              Xoá
            </button>
          </div>
        ` : ""}
      </article>
    `;
  }).join("");

  gridEl.querySelectorAll("[data-wall-card]").forEach((cardEl) => {
    cardEl.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-card-click]")) return;
      openWallWishById(cardEl.dataset.wallCard, true);
    });
  });

  gridEl.querySelectorAll("[data-wall-hide]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      adminChangeWishStatus(btn.dataset.wallHide, "hidden");
    });
  });

  gridEl.querySelectorAll("[data-wall-delete]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteWishById(btn.dataset.wallDelete);
    });
  });

  renderWishPagination({
    containerEl: paginationEl,
    currentPage: wishState.wallPage,
    totalPages,
    prefix: "shi-wall",
    onPageChange: (p) => {
      wishState.wallPage = p;
      renderPublicWall();
      scrollToSectionIfNeeded(gridEl);
    }
  });
}

// ==================== KHỞI CHẠY ỨNG DỤNG ====================
window.addEventListener("DOMContentLoaded", () => {
  setupMailboxOnlyMode();
  updateCountdownUI();
  setInterval(updateCountdownUI, 1000);

  getNativeEmojiData().catch(() => {});

  document.getElementById("login-modal-close")?.addEventListener("click", closeLoginModal);
  document.getElementById("modal-google-login-btn")?.addEventListener("click", signInWithGoogleForWish);
  document.getElementById("login-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "login-modal") closeLoginModal();
  });

  document.getElementById("reader-close-btn")?.addEventListener("click", closeWishReaderModal);
  document.getElementById("reader-prev-btn")?.addEventListener("click", () => navigateWishReader(-1));
  document.getElementById("reader-next-btn")?.addEventListener("click", () => navigateWishReader(1));
  document.getElementById("wish-reader-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "wish-reader-modal") closeWishReaderModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLoginModal();
      closeWishReaderModal();
      closeEmojiPickerPopover();
      return;
    }

    const readerModal = document.getElementById("wish-reader-modal");
    const isReaderOpen = readerModal && !readerModal.classList.contains("hidden");
    if (isReaderOpen) {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigateWishReader(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateWishReader(1);
      }
    }
  });

  document.getElementById("wish-search-input")?.addEventListener("input", (e) => {
    wishState.searchQuery = e.target.value || "";
    wishState.wallPage = 1;
    renderPublicWall();
  });

  let lastViewportWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    closeEmojiPickerPopover();
    const currentWidth = window.innerWidth;
    if (currentWidth === lastViewportWidth) return;
    const crossedDesktopBreakpoint =
      (lastViewportWidth < 1024 && currentWidth >= 1024) ||
      (lastViewportWidth >= 1024 && currentWidth < 1024);
    lastViewportWidth = currentWidth;
    if (crossedDesktopBreakpoint) {
      renderPublicWall();
      renderMyWishesPanel();
      renderAdminPanel();
    }
  });

  if (!window.shizuka29702FirebaseReady || !window.shizuka29702Auth) {
    wishState.isLoading = false;
    renderWishesSection();
    return;
  }

  const instantCache = readCachedApprovedCards();
  if (instantCache && instantCache.items.length > 0) {
    wishState.approvedWishes = instantCache.items
      .map((card) => ({
        ...card,
        icon: cleanWishIcon(card.icon),
        message: getCachedMessage(card.id, card.updatedAtMs) || ""
      }))
      .sort((a, b) => getWishTimestampMs(b) - getWishTimestampMs(a));
    wishState.isLoading = false;
  }
  renderWishesSection();

  let authResolved = false;
  setTimeout(() => {
    if (!authResolved) {
      loadWishesData(false);
    }
  }, 1200);

  window.shizuka29702Auth.onAuthStateChanged(async (user) => {
    authResolved = true;
    wishState.user = user || null;
    const adminList = Array.isArray(window.SHIZUKA29702_ADMIN_EMAILS)
      ? window.SHIZUKA29702_ADMIN_EMAILS.map((e) => String(e || "").trim().toLowerCase()).filter(Boolean)
      : (window.SHIZUKA29702_ADMIN_EMAIL ? [String(window.SHIZUKA29702_ADMIN_EMAIL).trim().toLowerCase()] : []);
    const email = String((user && user.email) || "").trim().toLowerCase();
    wishState.isAdmin = Boolean(user && email && adminList.includes(email));
    startReadStateSync(user ? user.uid : null);
    await loadWishesData(false);
  });
});

// ==================== HIỆU ỨNG KITTY RƠI PHÍA SAU NỀN (./kitty/kitty1..3.png) ====================
(function initKittyRain() {
  const KITTY_IMAGES = [
    "./kitty/kitty1.png",
    "./kitty/kitty2.png",
    "./kitty/kitty3.png"
  ];

  function start() {
    if (document.getElementById("kitty-rain-layer")) return;

    const layer = document.createElement("div");
    layer.id = "kitty-rain-layer";
    layer.setAttribute("aria-hidden", "true");

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 12 : 20;

    const assignedImages = Array.from(
      { length: count },
      (_, idx) => KITTY_IMAGES[idx % KITTY_IMAGES.length]
    );
    for (let i = assignedImages.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [assignedImages[i], assignedImages[j]] = [assignedImages[j], assignedImages[i]];
    }

    for (let i = 0; i < count; i++) {
      const img = document.createElement("img");
      img.src = assignedImages[i];
      img.alt = "";
      img.className = "kitty-flake";
      img.loading = "eager";
      img.onerror = () => {
        if (!img.dataset.triedFallback) {
          img.dataset.triedFallback = "1";
          img.src = "./kitty/kitty1.png";
        } else {
          img.style.display = "none";
        }
      };

      const size = Math.round((isMobile ? 38 : 48) + Math.random() * 20);
      const left = (i / count) * 96 + Math.random() * 4;
      const duration = (10 + Math.random() * 9).toFixed(1);
      const delay = (-Math.random() * 18).toFixed(1);
      const drift = Math.round((Math.random() - 0.5) * 70);
      const rotStart = Math.round((Math.random() - 0.5) * 28);
      const rotMid = rotStart + Math.round((Math.random() - 0.5) * 26);
      const rotEnd = rotStart + Math.round((Math.random() - 0.5) * 22);
      const opacity = (0.65 + Math.random() * 0.25).toFixed(2);

      img.style.setProperty("--x", `${left.toFixed(1)}%`);
      img.style.setProperty("--size", `${size}px`);
      img.style.setProperty("--duration", `${duration}s`);
      img.style.setProperty("--delay", `${delay}s`);
      img.style.setProperty("--drift", `${drift}px`);
      img.style.setProperty("--rot-start", `${rotStart}deg`);
      img.style.setProperty("--rot-mid", `${rotMid}deg`);
      img.style.setProperty("--rot-end", `${rotEnd}deg`);
      img.style.setProperty("--opacity", opacity);

      layer.appendChild(img);
    }

    document.body.prepend(layer);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

// ==================== PHÁT TỐI ĐA 50 VOICE TRONG ./audio/ (voice1.mp3..voice50.mp3) ====================
(function initShiVoicePlayer() {
  const TOTAL_VOICES = 50;
  const VOICE_GAP_MS = 2000;
  const GOODNIGHT_START_HOUR = 21;
  const GOODNIGHT_END_HOUR = 5;

  // Điền số thứ tự các file chúc ngủ ngon khi up đủ voice (VD: 5, 12, 33)
  const GOODNIGHT_VOICE_IDS = [];

  const goodnightSet = new Set(GOODNIGHT_VOICE_IDS);
  const missingVoices = new Set();

  const ICON_ON = `
    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H3v6h3l5 4V5z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
    </svg>
  `;

  const ICON_OFF = `
    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H3v6h3l5 4V5z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M16 9l5 6M21 9l-5 6" />
    </svg>
  `;

  if (TOTAL_VOICES <= 0) return;

  const audio = new Audio();
  audio.preload = "auto";

  let detectedTotalVoices = TOTAL_VOICES;
  let poolDetected = false;
  let queue = [];
  let lastVoiceNum = -1;
  let preloadedVoiceNum = -1;
  let lastNightMode = null;
  let gapTimer = null;
  let isActive = false;
  let userMuted = false;
  let isUnlocked = false;
  let isTryingPlay = false;
  let triggeredManually = false;
  let pausedByBackground = false;
  let wasPlayingBeforeHide = false;
  let isPageFocused = !document.hidden;
  let playToken = 0;
  let failedToken = -1;

  function isGoodnightTime() {
    const hour = new Date().getHours();
    if (GOODNIGHT_START_HOUR === GOODNIGHT_END_HOUR) return true;
    if (GOODNIGHT_START_HOUR > GOODNIGHT_END_HOUR) {
      return hour >= GOODNIGHT_START_HOUR || hour < GOODNIGHT_END_HOUR;
    }
    return hour >= GOODNIGHT_START_HOUR && hour < GOODNIGHT_END_HOUR;
  }

  function getVoiceSrc(num) {
    return `./audio/voice${num}.mp3`;
  }

  function getActiveVoiceNumbers() {
    const allowGoodnight = isGoodnightTime();
    const list = [];
    for (let i = 1; i <= detectedTotalVoices; i++) {
      if (missingVoices.has(i)) continue;
      if (!allowGoodnight && goodnightSet.has(i)) continue;
      list.push(i);
    }
    if (list.length === 0) {
      for (let i = 1; i <= detectedTotalVoices; i++) {
        if (!missingVoices.has(i)) list.push(i);
      }
    }
    return list;
  }

  function isPageBackgrounded() {
    return document.hidden || document.visibilityState === "hidden" || !isPageFocused;
  }

  function shuffleQueue() {
    const nightNow = isGoodnightTime();
    const arr = getActiveVoiceNumbers();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.length > 1 && arr[0] === lastVoiceNum) {
      const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
    queue = arr;
    lastNightMode = nightNow;
  }

  function popNextVoiceNum() {
    if (!poolDetected) return 1;
    if (detectedTotalVoices <= 0) return -1;
    const nightNow = isGoodnightTime();
    queue = queue.filter((n) => !missingVoices.has(n));
    if (queue.length === 0 || lastNightMode !== nightNow) {
      shuffleQueue();
    }
    return queue.length > 0 ? queue.shift() : -1;
  }

  function preloadNextClip() {
    const nextNum = popNextVoiceNum();
    if (nextNum === -1) return;
    preloadedVoiceNum = nextNum;
    lastVoiceNum = nextNum;
    audio.src = getVoiceSrc(nextNum);
    audio.load();
  }

  async function detectVoicePool() {
    try {
      const res2 = await fetch(getVoiceSrc(2), { method: "HEAD", cache: "no-store" });
      if (res2.ok) {
        detectedTotalVoices = TOTAL_VOICES;
        poolDetected = true;
        return;
      }
    } catch (e) {}

    try {
      const res1 = await fetch(getVoiceSrc(1), { method: "HEAD", cache: "no-store" });
      if (res1.ok) {
        detectedTotalVoices = 1;
        poolDetected = true;
        return;
      }
    } catch (e) {}

    detectedTotalVoices = 0;
    poolDetected = true;
  }

  function updateToggleButton() {
    const btn = document.getElementById("shi-sound-toggle");
    if (!btn) return;
    btn.innerHTML = isActive ? ICON_ON : ICON_OFF;
    btn.setAttribute("aria-pressed", String(isActive));
    btn.title = isActive ? "Đang bật giọng Shi (bấm để tắt)" : "Đang tắt âm thanh (bấm để bật)";
  }

  function clearGapTimer() {
    if (gapTimer) {
      clearTimeout(gapTimer);
      gapTimer = null;
    }
  }

  function addUnlockListeners() {
    ["click", "touchend", "keydown"].forEach((ev) => {
      window.addEventListener(ev, tryAutoStartOnInteraction, { capture: true, passive: true });
    });
  }

  function removeUnlockListeners() {
    ["click", "touchend", "keydown"].forEach((ev) => {
      window.removeEventListener(ev, tryAutoStartOnInteraction, true);
    });
  }

  function handleClipFailure(token) {
    if (token !== playToken || failedToken === token || userMuted) return;
    failedToken = token;
    if (lastVoiceNum > 0) {
      missingVoices.add(lastVoiceNum);
      queue = queue.filter((n) => n !== lastVoiceNum);
    }

    if (getActiveVoiceNumbers().length === 0) {
      isActive = false;
      isTryingPlay = false;
      removeUnlockListeners();
      updateToggleButton();
      if (triggeredManually) {
        notifyWish("Chưa tìm thấy file âm thanh trong thư mục audio!");
      }
      return;
    }

    clearGapTimer();
    gapTimer = setTimeout(() => {
      if (!userMuted && !isPageBackgrounded()) playVoiceNow(false);
    }, 40);
  }

  function playVoiceNow(usePreloaded = false) {
    if (userMuted || isTryingPlay || isPageBackgrounded()) return;
    clearGapTimer();

    const nightNow = isGoodnightTime();
    const canReusePreloaded =
      usePreloaded &&
      preloadedVoiceNum !== -1 &&
      !missingVoices.has(preloadedVoiceNum) &&
      audio.src &&
      (nightNow || !goodnightSet.has(preloadedVoiceNum));

    if (canReusePreloaded) {
      preloadedVoiceNum = -1;
    } else {
      const nextNum = popNextVoiceNum();
      if (nextNum === -1) {
        if (triggeredManually) {
          notifyWish("Chưa tìm thấy file âm thanh trong thư mục audio!");
        }
        return;
      }
      lastVoiceNum = nextNum;
      preloadedVoiceNum = -1;
      audio.src = getVoiceSrc(nextNum);
      audio.currentTime = 0;
    }

    const token = ++playToken;
    isTryingPlay = true;
    const playPromise = audio.play();

    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (token !== playToken) return;
          if (isPageBackgrounded() || userMuted) {
            audio.pause();
            return;
          }
          isUnlocked = true;
          isActive = true;
          pausedByBackground = false;
          removeUnlockListeners();
          updateToggleButton();
        })
        .catch((err) => {
          if (token !== playToken) return;
          isTryingPlay = false;
          const errName = err && err.name;
          if (errName === "AbortError") return;
          if (errName === "NotAllowedError") {
            isActive = false;
            if (!isUnlocked && lastVoiceNum !== -1) {
              preloadedVoiceNum = lastVoiceNum;
            }
            updateToggleButton();
            return;
          }
          handleClipFailure(token);
        })
        .finally(() => {
          if (token === playToken) isTryingPlay = false;
        });
    } else {
      isUnlocked = true;
      isActive = true;
      isTryingPlay = false;
      removeUnlockListeners();
      updateToggleButton();
    }
  }

  function stopVoiceCompletely() {
    userMuted = true;
    isActive = false;
    pausedByBackground = false;
    wasPlayingBeforeHide = false;
    playToken += 1;
    clearGapTimer();
    removeUnlockListeners();
    audio.pause();
    audio.currentTime = 0;
    updateToggleButton();
  }

  function tryAutoStartOnInteraction(e) {
    isPageFocused = true;
    if (userMuted || isUnlocked || isTryingPlay || document.hidden) return;
    if (poolDetected && detectedTotalVoices <= 0) return;
    if (e.target && e.target.closest && e.target.closest("#shi-sound-toggle")) return;
    triggeredManually = false;
    playVoiceNow(preloadedVoiceNum !== -1);
  }

  function pauseVoiceForBackground() {
    isPageFocused = false;
    clearGapTimer();
    if (!userMuted && isActive) {
      pausedByBackground = true;
      wasPlayingBeforeHide = !audio.paused && !audio.ended;
      audio.pause();
    } else if (!audio.paused) {
      audio.pause();
    }
  }

  function resumeVoiceFromBackground() {
    if (document.hidden || document.visibilityState === "hidden") return;
    isPageFocused = true;
    if (!pausedByBackground || userMuted || !isActive) return;

    pausedByBackground = false;
    if (wasPlayingBeforeHide && !audio.ended && audio.src) {
      wasPlayingBeforeHide = false;
      audio.play().catch(() => {
        isActive = false;
        isUnlocked = false;
        updateToggleButton();
        addUnlockListeners();
      });
    } else {
      wasPlayingBeforeHide = false;
      clearGapTimer();
      gapTimer = setTimeout(() => {
        if (!userMuted && isActive && !isPageBackgrounded()) playVoiceNow(false);
      }, 400);
    }
  }

  function handleVisibilityChange() {
    if (document.hidden || document.visibilityState === "hidden") {
      pauseVoiceForBackground();
    } else {
      resumeVoiceFromBackground();
    }
  }

  audio.addEventListener("ended", () => {
    if (userMuted || !isActive || isPageBackgrounded()) return;
    clearGapTimer();
    gapTimer = setTimeout(() => {
      if (!userMuted && isActive && !isPageBackgrounded()) playVoiceNow(false);
    }, VOICE_GAP_MS);
  });

  audio.addEventListener("error", () => {
    if (userMuted || (!isActive && !isTryingPlay && !triggeredManually)) return;
    handleClipFailure(playToken);
  });

  function setup() {
    const btn = document.getElementById("shi-sound-toggle");
    if (!btn) return;

    updateToggleButton();

    detectVoicePool().then(() => {
      queue = [];
      if (detectedTotalVoices > 0 && !isUnlocked && !isTryingPlay && !userMuted) {
        preloadNextClip();
      }
    });

    btn.addEventListener("click", () => {
      isPageFocused = true;
      if (isActive) {
        stopVoiceCompletely();
      } else {
        userMuted = false;
        pausedByBackground = false;
        triggeredManually = true;
        missingVoices.clear();
        playVoiceNow(preloadedVoiceNum !== -1);
      }
    });

    addUnlockListeners();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("webkitvisibilitychange", handleVisibilityChange);
    window.addEventListener("blur", pauseVoiceForBackground);
    window.addEventListener("pagehide", pauseVoiceForBackground);
    window.addEventListener("freeze", pauseVoiceForBackground);
    window.addEventListener("focus", resumeVoiceFromBackground);
    window.addEventListener("pageshow", resumeVoiceFromBackground);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
