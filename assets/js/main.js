/* =========================================================================
   LOGIC GIAO DIỆN & TƯƠNG TÁC CHÍNH CHO FORSHI (6 TAB ĐỘC LẬP + DỮ LIỆU THẬT)
   ========================================================================= */

const MATCH_PAGE_SIZE = 5;   // Lịch sử thi đấu: 1 cột x 5 hàng (cả Laptop & Điện thoại)
const GALLERY_PAGE_SIZE = 6; // Thư viện ảnh: 6 ảnh / 1 trang (2x3 mobile, 3x2 laptop)
const MEDIA_PAGE_SIZE = 6;   // Sự kiện, Trailer & Job: 6 thẻ / 1 trang (2 hàng x 3 cột laptop)
const VALID_TABS = ["ho-so", "thanh-tich", "thu-vien", "su-kien", "tiktok-live", "loi-nhan"];

const state = {
  activeTab: "ho-so",
  matchTournament: "Tất cả",
  matchOnlyPlayoffs: false,
  matchOnlyMvp: false,
  matchPage: 1,
  expandedMatchId: null,
  mediaCategory: "Tất cả",
  mediaYear: "Tất cả",
  mediaPage: 1,
  galleryFilter: "Tất cả",
  galleryPage: 1,
  eventYear: 2026,
  eventMonth: 10, // 10 = Tháng 11
  selectedEventDate: "2026-11-08",
  liveYear: 2026,
  liveMonth: 10,
  selectedLiveDate: "2026-11-19",
  isLiveDemo: false, // Đồng bộ từ site_config.is_live trên Supabase
  lightboxItems: [],
  lightboxIndex: 0
};

function formatDateKey(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

// Chuyển ngày dạng DD/MM/YYYY hoặc MM/YYYY về chuỗi YYYY-MM-DD để sắp xếp chuẩn xác
function getSortableDateKey(item) {
  if (item && item.sortDate) return String(item.sortDate);
  const raw = String((item && item.date) || "").trim();
  const fullMatch = raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (fullMatch) {
    const [, d, m, y] = fullMatch;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  const monthMatch = raw.match(/(\d{1,2})\/(\d{4})/);
  if (monthMatch) {
    const [, m, y] = monthMatch;
    return `${y}-${m.padStart(2, "0")}-15`;
  }
  const yearMatch = raw.match(/(\d{4})/);
  if (yearMatch) return `${yearMatch[1]}-01-01`;
  return "0000-00-00";
}

let toastTimer = null;
function showToast(message) {
  const box = document.getElementById("toast-box");
  const text = document.getElementById("toast-message");
  if (!box || !text) return;
  text.textContent = message;
  box.classList.remove("hidden");
  box.classList.add("flex");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add("hidden");
    box.classList.remove("flex");
  }, 2800);
}

// ==================== BỘ PHÂN TRANG TỐI GIẢN "COMPACT PILL" (← Trang 4 / 6 →) ====================
function renderSmartPagination({ containerEl, currentPage, totalPages, prefix, onPageChange }) {
  if (!containerEl) return;

  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;
  const canJump = totalPages > 1;

  containerEl.innerHTML = `
    <div class="inline-flex items-center gap-3 sm:gap-4 bg-white/95 px-2.5 sm:px-3 py-2 rounded-full border border-pastelPink/60 shadow-sm select-none">
      <button id="${prefix}-page-prev" type="button" aria-label="Trang trước" ${isFirst ? "disabled" : ""}
        class="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center font-bold text-base transition-all shadow-sm ${
          isFirst
            ? "bg-blushSoft/60 text-pastelPink cursor-not-allowed"
            : "bg-blushSoft hover:bg-pastelPink/60 text-roseWarm cursor-pointer hover:scale-105"
        }">
        ←
      </button>

      <div class="flex items-center gap-1.5 px-1 text-xs sm:text-sm font-extrabold text-cocoaLight whitespace-nowrap">
        <span>Trang</span>
        <span id="${prefix}-page-jump-wrap" class="inline-flex items-center">
          ${canJump ? `
            <button id="${prefix}-page-jump-btn" type="button" title="Bấm để nhập số trang muốn nhảy tới"
              class="min-w-[1.8rem] px-2 py-0.5 rounded-lg bg-blushSoft hover:bg-pastelPink/60 text-roseWarm font-display font-extrabold text-sm transition-colors cursor-pointer">
              ${currentPage}
            </button>
          ` : `
            <strong class="text-roseWarm font-display text-sm px-0.5">${currentPage}</strong>
          `}
        </span>
        <span>/</span>
        <span class="text-cocoa">${totalPages}</span>
      </div>

      <button id="${prefix}-page-next" type="button" aria-label="Trang tiếp theo" ${isLast ? "disabled" : ""}
        class="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center font-bold text-base transition-all shadow-sm ${
          isLast
            ? "bg-blushSoft/60 text-pastelPink cursor-not-allowed"
            : "bg-roseWarm hover:bg-roseDeep text-white cursor-pointer hover:scale-105"
        }">
        →
      </button>
    </div>
  `;

  document.getElementById(`${prefix}-page-prev`)?.addEventListener("click", () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  });

  document.getElementById(`${prefix}-page-next`)?.addEventListener("click", () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  });

  // Bấm trực tiếp vào số trang hiện tại để mở ô gõ số nhảy trang
  const jumpBtn = document.getElementById(`${prefix}-page-jump-btn`);
  const jumpWrap = document.getElementById(`${prefix}-page-jump-wrap`);
  if (jumpBtn && jumpWrap) {
    jumpBtn.addEventListener("click", () => {
      jumpWrap.innerHTML = `
        <input id="${prefix}-page-jump-input" type="number" inputmode="numeric" min="1" max="${totalPages}" value="${currentPage}"
          aria-label="Nhập số trang"
          class="w-12 text-center px-1.5 py-0.5 rounded-lg border-2 border-roseWarm bg-white text-roseWarm font-display font-extrabold text-sm focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
      `;

      const input = document.getElementById(`${prefix}-page-jump-input`);
      if (!input) return;
      input.focus();
      input.select();

      let done = false;
      const commitJump = (shouldJump) => {
        if (done) return;
        done = true;

        const parsed = parseInt(input.value, 10);
        if (shouldJump && !Number.isNaN(parsed)) {
          const clamped = Math.min(totalPages, Math.max(1, parsed));
          if (clamped !== currentPage) {
            onPageChange(clamped);
            return;
          }
        }
        renderSmartPagination({ containerEl, currentPage, totalPages, prefix, onPageChange });
      };

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commitJump(true);
        } else if (e.key === "Escape") {
          e.preventDefault();
          commitJump(false);
        }
      });

      input.addEventListener("blur", () => commitJump(true));
    });
  }
}

// Đưa khung nhìn điện thoại về ngay đầu danh sách trong 1 khung hình duy nhất (hết hẳn hiện tượng giật Safari)
function snapToListTopOnMobile(listEl) {
  if (!listEl) return;
  const targetY = Math.max(0, Math.round(listEl.getBoundingClientRect().top + window.scrollY - 80));
  window.scrollTo(0, targetY);
}

// ==================== CHUYỂN ĐỔI 6 TRANG TAB RIÊNG BIỆT ====================
function switchTab(tabId, updateHistory = true) {
  const targetTab = VALID_TABS.includes(tabId) ? tabId : "ho-so";
  state.activeTab = targetTab;

  document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
    if (panel.dataset.tabPanel === targetTab) {
      panel.classList.remove("hidden");
      panel.classList.remove("animate-fadeInUp");
      void panel.offsetWidth;
      panel.classList.add("animate-fadeInUp");
    } else {
      panel.classList.add("hidden");
    }
  });

  document.querySelectorAll(".nav-tab-link").forEach((link) => {
    const isActive = link.dataset.tabTarget === targetTab;
    link.classList.toggle("bg-blushSoft", isActive);
    link.classList.toggle("text-roseWarm", isActive);
    link.classList.toggle("shadow-sm", isActive);
    link.classList.toggle("text-cocoa", !isActive);
    link.classList.toggle("hover:bg-blushSoft", !isActive);
    link.classList.toggle("hover:text-roseWarm", !isActive);
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    const isActive = link.dataset.tabTarget === targetTab;
    link.classList.toggle("bg-blushSoft", isActive);
    link.classList.toggle("text-roseWarm", isActive);
    link.classList.toggle("text-cocoa", !isActive);
    link.classList.toggle("hover:bg-blushSoft", !isActive);
    link.classList.toggle("hover:text-roseWarm", !isActive);
  });

  document.getElementById("mobile-menu")?.classList.add("hidden");

  if (updateHistory && window.location.hash !== `#${targetTab}`) {
    history.pushState(null, "", `#${targetTab}`);
  }

  window.scrollTo(0, 0);

  if (targetTab === "thu-vien") syncDesktopGalleryLock();
  if (targetTab === "thanh-tich") syncDesktopMatchLock();
  if (targetTab === "su-kien") syncDesktopMediaLock();
}

// Minh họa SVG pastel đáng yêu làm khung ảnh mẫu (khi chưa dán imageUrl thật)
function buildArtworkHTML(item, aspectClass = "aspect-[4/3]") {
  if (item.imageUrl && item.imageUrl.trim() !== "") {
    return `
      <div class="w-full ${aspectClass} bg-blushSoft overflow-hidden relative">
        <img src="${item.imageUrl}" alt="${item.title}"
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             onerror="this.parentElement.innerHTML = window.buildFallbackSVG('${item.theme || 'blush'}', '${item.motif || 'bow'}', '${(item.title || '').replace(/'/g, '')}')" />
      </div>
    `;
  }
  return `
    <div class="w-full ${aspectClass} overflow-hidden relative">
      ${buildFallbackSVG(item.theme || "blush", item.motif || "bow", item.title || "forshi")}
    </div>
  `;
}

function buildFallbackSVG(theme, motif, label) {
  const gradients = {
    blush: ["#FFEBF2", "#FFD1E3", "#E57399"],
    peach: ["#FFF1EB", "#FFD7C9", "#E57A84"],
    rose: ["#FFE4EE", "#FFB8D0", "#C9547C"],
    lavender: ["#F7ECFF", "#E5D0FF", "#B57EDC"],
    berry: ["#34252E", "#5A384C", "#FF94B8"]
  };
  const [c1, c2, accent] = gradients[theme] || gradients.blush;
  const isDark = theme === "berry";
  const textColor = isDark ? "#FFEBF2" : "#4E3840";

  const icons = {
    bow: `<g transform="translate(150, 72)">
            <path d="M40 34C30 16 12 10 5 22C-2 34 5 52 18 54C30 56 37 44 40 34Z" fill="${accent}" opacity="0.9"/>
            <path d="M60 34C70 16 88 10 95 22C102 34 95 52 82 54C70 56 63 44 60 34Z" fill="${accent}" opacity="0.9"/>
            <circle cx="50" cy="34" r="13" fill="#FFF5F8" stroke="${accent}" stroke-width="5"/>
          </g>`,
    trophy: `<g transform="translate(155, 62)">
              <path d="M20 12H70V34C70 50 58 62 45 62C32 62 20 50 20 34V12Z" fill="${accent}" opacity="0.9"/>
              <path d="M20 18H8C8 32 14 40 22 40M70 18H82C82 32 76 40 68 40" stroke="${accent}" stroke-width="5" fill="none" stroke-linecap="round"/>
              <rect x="39" y="60" width="12" height="16" fill="${accent}"/>
              <rect x="25" y="75" width="40" height="9" rx="4.5" fill="${accent}"/>
              <circle cx="45" cy="34" r="8" fill="#FFF5F8"/>
            </g>`,
    crown: `<g transform="translate(150, 68)">
              <path d="M10 64L18 20L40 42L50 14L60 42L82 20L90 64H10Z" fill="${accent}" opacity="0.92" stroke="#FFF5F8" stroke-width="3" stroke-linejoin="round"/>
              <circle cx="50" cy="12" r="5" fill="#FFF5F8"/>
              <circle cx="18" cy="18" r="4" fill="#FFF5F8"/>
              <circle cx="82" cy="18" r="4" fill="#FFF5F8"/>
            </g>`,
    kitty: `<g transform="translate(152, 60)">
              <path d="M22 36L18 12L40 24" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>
              <path d="M74 36L78 12L56 24" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>
              <ellipse cx="48" cy="50" rx="34" ry="27" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5"/>
              <circle cx="35" cy="48" r="3" fill="#4E3840"/>
              <circle cx="61" cy="48" r="3" fill="#4E3840"/>
              <ellipse cx="48" cy="54" rx="4" ry="2.5" fill="#FFD166"/>
              <circle cx="66" cy="24" r="9" fill="${accent}"/>
            </g>`,
    team: `<g transform="translate(142, 68)">
             <circle cx="30" cy="28" r="14" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5"/>
             <circle cx="86" cy="28" r="14" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5"/>
             <circle cx="58" cy="22" r="17" fill="${accent}"/>
             <path d="M12 68C12 52 24 46 34 46H82C92 46 104 52 104 68" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
           </g>`,
    stage: `<g transform="translate(145, 65)">
              <rect x="8" y="14" width="94" height="58" rx="14" fill="#FFFFFF" fill-opacity="0.16" stroke="${accent}" stroke-width="3.5"/>
              <polygon points="46,30 70,43 46,56" fill="${accent}"/>
              <circle cx="24" cy="26" r="4" fill="${accent}"/>
            </g>`,
    star: `<g transform="translate(155, 62)">
             <path d="M45 8L55 32L81 34L61 51L67 77L45 63L23 77L29 51L9 34L35 32L45 8Z" fill="${accent}" stroke="#FFF5F8" stroke-width="3" stroke-linejoin="round"/>
           </g>`,
    camera: `<g transform="translate(150, 68)">
               <rect x="10" y="18" width="80" height="52" rx="14" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5"/>
               <path d="M32 18L38 8H62L68 18" fill="#FFFFFF" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>
               <circle cx="50" cy="44" r="15" fill="${accent}" opacity="0.88"/>
               <circle cx="50" cy="44" r="7" fill="#FFF5F8"/>
             </g>`,
    heart: `<g transform="translate(152, 66)">
              <path d="M48 72C48 72 12 49 12 27C12 15 21 7 32 7C39 7 45 11 48 17C51 11 57 7 64 7C75 7 84 15 84 27C84 49 48 72 48 72Z" fill="${accent}" opacity="0.9"/>
            </g>`
  };

  const uid = `g_${Math.random().toString(36).slice(2, 8)}`;
  return `
    <svg viewBox="0 0 400 260" class="w-full h-full block transition-transform duration-500 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#${uid})"/>
      <circle cx="56" cy="48" r="28" fill="#FFFFFF" opacity="${isDark ? 0.07 : 0.45}"/>
      <circle cx="348" cy="212" r="42" fill="#FFFFFF" opacity="${isDark ? 0.07 : 0.4}"/>
      <circle cx="330" cy="44" r="12" fill="${accent}" opacity="0.22"/>
      <circle cx="72" cy="216" r="10" fill="${accent}" opacity="0.2"/>
      ${icons[motif] || icons.bow}
      <rect x="75" y="184" width="250" height="32" rx="16" fill="#FFFFFF" opacity="${isDark ? 0.14 : 0.88}"/>
      <text x="200" y="205" text-anchor="middle" fill="${textColor}" font-family="Quicksand, sans-serif" font-size="13" font-weight="700">
        ${label.length > 26 ? label.slice(0, 25) + "…" : label}
      </text>
    </svg>
  `;
}
window.buildFallbackSVG = buildFallbackSVG;

// ==================== 1. RENDER HỒ SƠ & DẢI HÀNH TRÌNH ĐỘI TUYỂN ====================
function renderProfile() {
  const subtitleEl = document.getElementById("profile-subtitle");
  const bioEl = document.getElementById("profile-bio");
  const tagsEl = document.getElementById("profile-tags");
  const statsEl = document.getElementById("profile-stats-grid");
  const teamsEl = document.getElementById("profile-teams-ribbon");
  const avatarBox = document.getElementById("hero-avatar-box");

  if (PROFILE_DATA.avatarUrl && avatarBox) {
    avatarBox.innerHTML = `<img src="${PROFILE_DATA.avatarUrl}" alt="${PROFILE_DATA.ign}" class="w-full h-full object-cover" />`;
  }

  if (subtitleEl) subtitleEl.textContent = PROFILE_DATA.subtitle;
  if (bioEl) bioEl.textContent = PROFILE_DATA.bio;

  if (tagsEl) {
    tagsEl.innerHTML = PROFILE_DATA.tags.map(tag => `
      <span class="px-3 py-1 rounded-full bg-white border border-pastelPink/60 text-[11px] sm:text-xs font-bold text-cocoa shadow-sm">
        ${tag}
      </span>
    `).join("");
  }

  if (statsEl) {
    statsEl.innerHTML = PROFILE_DATA.highlights.map(stat => `
      <div class="rounded-2xl sm:rounded-3xl bg-white/95 border border-pastelPink/50 p-3 sm:p-4 shadow-sm hover:shadow-pastel hover:-translate-y-0.5 transition-all text-center lg:text-left">
        <div class="text-lg sm:text-xl mb-1">${stat.icon}</div>
        <div class="font-display text-xl sm:text-2xl font-extrabold text-roseWarm leading-none">${stat.value}</div>
        <div class="text-xs font-bold text-cocoa mt-1.5">${stat.label}</div>
        <div class="text-[11px] text-cocoaLight mt-0.5 line-clamp-1">${stat.sub}</div>
      </div>
    `).join("");
  }

  if (teamsEl && PROFILE_DATA.teamsJourney) {
    teamsEl.innerHTML = PROFILE_DATA.teamsJourney.map((t, idx) => `
      <div class="inline-flex items-center gap-1.5">
        <span title="${t.name} (${t.period})"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-extrabold border ${
                t.current
                  ? "bg-roseWarm text-white border-roseWarm shadow-sm"
                  : "bg-blush text-cocoa border-pastelPink/60"
              }">
          <span>${t.short}</span>
          <span class="text-[10px] font-semibold ${t.current ? 'text-white/85' : 'text-cocoaLight'}">${t.period}</span>
        </span>
        ${idx < PROFILE_DATA.teamsJourney.length - 1 ? `<span class="text-pastelPink font-bold text-xs">→</span>` : ""}
      </div>
    `).join("");
  }
}

// ==================== 2. RENDER BẢNG VÀNG THÀNH TÍCH (8/8 CỘT MỐC + TRỤC CHẤM HỒNG GIỮA THẺ) ====================
function getMedalBadgeStyle(medal) {
  if (medal === "gold") return "bg-amber-50 text-amber-800 border-amber-300";
  if (medal === "silver") return "bg-slate-100 text-slate-700 border-slate-300";
  if (medal === "bronze") return "bg-orange-50 text-orange-800 border-orange-200";
  return "bg-blushSoft text-roseDeep border-pastelPink";
}

function getTierBadgeStyle(tier) {
  if (tier === "Quốc tế") return "bg-purple-50 text-purple-700 border-purple-200";
  if (tier === "Sinh viên") return "bg-sky-50 text-sky-700 border-sky-200";
  return "bg-blushSoft text-roseDeep border-pastelPink";
}

function renderAchievements() {
  const listEl = document.getElementById("achievements-list");
  if (!listEl) return;

  listEl.innerHTML = ACHIEVEMENTS_DATA.map((item) => {
    const medalStyle = getMedalBadgeStyle(item.medal);
    const tierStyle = getTierBadgeStyle(item.tier);
    const medalIcon = item.medal === "gold" ? "🥇" : (item.medal === "silver" ? "🥈" : (item.medal === "bronze" ? "🥉" : "🎀"));

    return `
      <article class="relative rounded-[1.6rem] bg-white border ${item.highlight ? 'border-roseWarm/55 shadow-pastel' : 'border-pastelPink/50 shadow-sm'} p-4 sm:p-5 hover:shadow-pastelHover transition-all">
        <span class="absolute -left-[29px] sm:-left-[33px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full ${item.highlight ? 'bg-roseWarm ring-4 ring-pastelPink/60' : 'bg-pastelPink ring-4 ring-white'} shadow-sm"></span>
        <div class="flex flex-col md:flex-row md:items-center gap-3 md:gap-5">

          <div class="flex items-center justify-between md:justify-start md:flex-col md:items-center md:w-28 shrink-0 gap-2 md:gap-1.5 md:border-r md:border-pastelPink/40 md:pr-4">
            <span class="font-display font-extrabold text-sm sm:text-base text-roseWarm">${item.dateLabel}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${tierStyle}">
              ${item.tier || "Chuyên nghiệp"}
            </span>
          </div>

          <div class="flex-1 space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-extrabold border ${medalStyle}">
                ${medalIcon} ${item.placement}
              </span>
              <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-blush text-cocoaLight">
                🛡️ ${item.team}
              </span>
            </div>

            <h3 class="font-display text-base sm:text-lg font-bold text-cocoa leading-snug">
              ${item.tournament}
            </h3>

            <p class="text-xs sm:text-sm text-cocoaLight leading-relaxed">
              ${item.description}
            </p>

            ${item.awards && item.awards.length > 0 ? `
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${item.awards.map(aw => `
                  <span class="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-gradient-to-r from-blushSoft to-pastelPink/40 border border-pastelPink text-[11px] font-extrabold text-roseDeep">
                    <span>👑</span>
                    <span>${aw}</span>
                  </span>
                `).join("")}
              </div>
            ` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// ==================== 3. RENDER LỊCH SỬ THI ĐẤU (QUÁ KHỨ → HIỆN TẠI · 1 CỘT x 5 HÀNG) ====================
const MATCH_TOURNAMENT_TABS = ["Tất cả", "VL SEA Games 33", "QOG Spring 2026", "APL 2026", "QOG Winter 2026"];

function isDesktopViewport() {
  return window.innerWidth >= 1024;
}

let lockedMatchGridMinHeight = 0;

function getFilteredMatches() {
  return MATCH_HISTORY_DATA
    .filter(m => {
      if (state.matchTournament !== "Tất cả" && m.tournamentKey !== state.matchTournament) return false;
      if (state.matchOnlyPlayoffs && !m.isPlayoff) return false;
      if (state.matchOnlyMvp && !m.shizukaMvp) return false;
      return true;
    })
    .sort((a, b) => getSortableDateKey(a).localeCompare(getSortableDateKey(b))); // Quá khứ -> Hiện tại
}

function syncDesktopMatchLock() {
  const listEl = document.getElementById("match-history-list");
  if (!listEl) return;

  const totalPages = Math.max(1, Math.ceil(getFilteredMatches().length / MATCH_PAGE_SIZE));

  if (!isDesktopViewport() || totalPages <= 1) {
    listEl.style.minHeight = "";
    return;
  }

  requestAnimationFrame(() => {
    if (listEl.children.length === MATCH_PAGE_SIZE && !state.expandedMatchId && listEl.offsetHeight > 0) {
      lockedMatchGridMinHeight = listEl.offsetHeight;
    }
    if (lockedMatchGridMinHeight > 0) {
      listEl.style.minHeight = `${lockedMatchGridMinHeight}px`;
    }
  });
}

function changeMatchPage(newPage) {
  const listEl = document.getElementById("match-history-list");
  const desktop = isDesktopViewport();

  if (desktop && listEl && listEl.children.length === MATCH_PAGE_SIZE && !state.expandedMatchId && listEl.offsetHeight > 0) {
    lockedMatchGridMinHeight = listEl.offsetHeight;
  }

  // Đo tọa độ đầu danh sách TRƯỚC khi thay đổi DOM để tránh trình duyệt tự đẩy scroll
  const mobileTargetY = !desktop && listEl
    ? Math.max(0, Math.round(listEl.getBoundingClientRect().top + window.scrollY - 80))
    : null;

  state.matchPage = newPage;
  state.expandedMatchId = null;
  renderMatchHistory();

  if (desktop) {
    if (listEl && lockedMatchGridMinHeight > 0) {
      listEl.style.minHeight = `${lockedMatchGridMinHeight}px`;
    }
  } else if (listEl && mobileTargetY !== null) {
    listEl.style.minHeight = "";
    window.scrollTo(0, mobileTargetY);
  }
}

function renderMatchHistory() {
  const tabsEl = document.getElementById("match-tournament-tabs");
  const chipsEl = document.getElementById("match-chip-filters");
  const listEl = document.getElementById("match-history-list");
  const paginationEl = document.getElementById("match-pagination");

  if (tabsEl) {
    tabsEl.innerHTML = MATCH_TOURNAMENT_TABS.map(t => {
      const active = state.matchTournament === t;
      return `
        <button type="button" data-match-tour="${t}"
          class="shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
            active
              ? "bg-roseWarm text-white border-roseWarm shadow-pastel"
              : "bg-white text-cocoa border-pastelPink/60 hover:bg-blushSoft hover:text-roseWarm"
          }">
          ${t}
        </button>
      `;
    }).join("");

    tabsEl.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.matchTournament = btn.dataset.matchTour;
        state.matchPage = 1;
        state.expandedMatchId = null;
        lockedMatchGridMinHeight = 0;
        if (listEl) listEl.style.minHeight = "";
        renderMatchHistory();
      });
    });
  }

  if (chipsEl) {
    chipsEl.innerHTML = `
      <span class="text-xs font-bold text-cocoaLight mr-1">Lọc nhanh:</span>
      <button type="button" id="chip-match-playoff"
        class="px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border ${
          state.matchOnlyPlayoffs
            ? "bg-berryDark text-fairyPink border-berryDark shadow-sm"
            : "bg-white text-cocoaLight border-pastelPink/60 hover:bg-blushSoft hover:text-roseWarm"
        }">
        🔥 Playoffs / Chung kết
      </button>
      <button type="button" id="chip-match-mvp"
        class="px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border ${
          state.matchOnlyMvp
            ? "bg-amber-500 text-white border-amber-500 shadow-sm"
            : "bg-white text-cocoaLight border-pastelPink/60 hover:bg-blushSoft hover:text-roseWarm"
        }">
        👑 Shizuka MVP / FMVP
      </button>
    `;

    document.getElementById("chip-match-playoff")?.addEventListener("click", () => {
      state.matchOnlyPlayoffs = !state.matchOnlyPlayoffs;
      state.matchPage = 1;
      state.expandedMatchId = null;
      lockedMatchGridMinHeight = 0;
      if (listEl) listEl.style.minHeight = "";
      renderMatchHistory();
    });
    document.getElementById("chip-match-mvp")?.addEventListener("click", () => {
      state.matchOnlyMvp = !state.matchOnlyMvp;
      state.matchPage = 1;
      state.expandedMatchId = null;
      lockedMatchGridMinHeight = 0;
      if (listEl) listEl.style.minHeight = "";
      renderMatchHistory();
    });
  }

  const filteredMatches = getFilteredMatches();
  const totalPages = Math.max(1, Math.ceil(filteredMatches.length / MATCH_PAGE_SIZE));
  if (state.matchPage > totalPages) state.matchPage = totalPages;
  if (state.matchPage < 1) state.matchPage = 1;

  const startIndex = (state.matchPage - 1) * MATCH_PAGE_SIZE;
  const pageItems = filteredMatches.slice(startIndex, startIndex + MATCH_PAGE_SIZE);

  if (listEl) {
    listEl.style.overflowAnchor = "none";

    if (filteredMatches.length === 0) {
      listEl.style.minHeight = "";
      listEl.innerHTML = `
        <div class="rounded-3xl bg-white border border-pastelPink/50 p-8 text-center space-y-2">
          <div class="text-2xl">🎀</div>
          <p class="text-sm font-bold text-cocoa">Không có trận đấu nào khớp với bộ lọc đang chọn.</p>
          <p class="text-xs text-cocoaLight">Bạn thử tắt bớt thẻ lọc nhanh hoặc chọn lại "Tất cả" nhé!</p>
        </div>
      `;
      if (paginationEl) paginationEl.innerHTML = "";
      return;
    }

    listEl.classList.add("content-start", "items-start");

    listEl.innerHTML = pageItems.map(m => {
      const isOpen = state.expandedMatchId === m.id;
      const scoreStyle =
        m.result === "win"
          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
          : (m.result === "loss"
            ? "bg-rose-50 text-rose-700 border-rose-200"
            : "bg-blushSoft text-cocoaLight border-pastelPink");
      const timeSuffix = (m.time && m.time !== "Vòng bảng" && m.time !== "Khai màn" && m.time !== "Chung kết")
        ? ` · ${m.time}`
        : "";

      return `
        <div class="rounded-[1.5rem] bg-white border ${isOpen ? 'border-roseWarm/60 shadow-pastel' : 'border-pastelPink/50 shadow-sm'} overflow-hidden">
          <button type="button" data-match-toggle="${m.id}"
            class="w-full text-left p-4 sm:px-5 sm:py-4 hover:bg-blush/50 transition-colors">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-4">

              <div class="flex items-center justify-between md:flex-col md:items-start gap-1.5 md:w-48 shrink-0">
                <span class="text-xs font-extrabold text-roseWarm bg-blushSoft px-2.5 py-1 rounded-full">
                  📅 ${m.date}${timeSuffix}
                </span>
                <span class="text-[11px] font-bold text-cocoaLight">${m.tournamentKey}</span>
              </div>

              <div class="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div class="space-y-0.5">
                  <div class="text-[11px] font-bold text-cocoaLight">${m.stage}</div>
                  <div class="font-display font-bold text-sm sm:text-base text-cocoa flex items-center gap-2 flex-wrap">
                    <span class="text-roseDeep">${m.team}</span>
                    <span class="px-2.5 py-0.5 rounded-xl text-xs sm:text-sm font-extrabold border ${scoreStyle}">${m.score}</span>
                    <span>${m.opponent}</span>
                  </div>
                </div>

                <div class="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-1 sm:pt-0">
                  ${m.mvpBadge ? `
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold ${m.shizukaMvp ? 'bg-amber-50 text-amber-800 border border-amber-300' : 'bg-blush text-cocoaLight border border-pastelPink/50'}">
                      ${m.shizukaMvp ? '👑' : '✨'} ${m.mvpBadge}
                    </span>
                  ` : `<span></span>`}
                  <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blushSoft text-roseWarm text-[11px] font-extrabold">
                    <span>${isOpen ? "Thu gọn" : "Đội hình"}</span>
                    <span class="transition-transform ${isOpen ? 'rotate-180' : ''}">▾</span>
                  </span>
                </div>
              </div>

            </div>
          </button>

          ${isOpen ? `
            <div class="px-4 sm:px-5 pb-4 pt-2.5 border-t border-pastelPink/35 bg-blush/55 space-y-2 text-xs sm:text-sm">
              <div class="flex items-start gap-2">
                <span class="font-extrabold text-roseWarm shrink-0">👥 Đội hình:</span>
                <span class="text-cocoa font-semibold">${m.teammates}</span>
              </div>
              <div class="flex items-start gap-2">
                <span class="font-extrabold text-roseWarm shrink-0">📍 Địa điểm:</span>
                <span class="text-cocoaLight font-semibold">${m.venue}</span>
              </div>
              <div class="flex items-start gap-2">
                <span class="font-extrabold text-roseWarm shrink-0">📝 Ghi chú:</span>
                <span class="text-cocoaLight">${m.note}</span>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    syncDesktopMatchLock();

    listEl.querySelectorAll("[data-match-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.matchToggle;
        state.expandedMatchId = state.expandedMatchId === id ? null : id;
        renderMatchHistory();
      });
    });
  }

  renderSmartPagination({
    containerEl: paginationEl,
    currentPage: state.matchPage,
    totalPages,
    prefix: "match",
    onPageChange: changeMatchPage
  });
}

// ==================== 4. RENDER THƯ VIỆN ẢNH (MỚI NHẤT → QUÁ KHỨ · 6 ẢNH/TRANG) ====================
const GALLERY_CATEGORIES = ["Tất cả", "Thi đấu & Nâng cúp", "Sự kiện Offline", "Cosplay & Đời thường", "Đồng đội", "MVP / FMVP"];

function isDesktopGallery() {
  return window.innerWidth >= 1024;
}

let lockedGridMinHeight = 0;
let lockedMediaGridMinHeight = 0;
let lastViewportWidth = window.innerWidth;
let lastWasDesktop = isDesktopViewport();

function getFilteredGallery() {
  return GALLERY_DATA
    .filter(g => state.galleryFilter === "Tất cả" || g.category === state.galleryFilter)
    .sort((a, b) => getSortableDateKey(b).localeCompare(getSortableDateKey(a))); // Mới nhất -> Quá khứ
}

function syncDesktopGalleryLock() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  const totalPages = Math.max(1, Math.ceil(getFilteredGallery().length / GALLERY_PAGE_SIZE));

  if (!isDesktopGallery() || totalPages <= 1) {
    grid.style.minHeight = "";
    return;
  }

  requestAnimationFrame(() => {
    if (grid.children.length === GALLERY_PAGE_SIZE && grid.offsetHeight > 0) {
      lockedGridMinHeight = grid.offsetHeight;
    }
    if (lockedGridMinHeight > 0) {
      grid.style.minHeight = `${lockedGridMinHeight}px`;
    }
  });
}

window.addEventListener("resize", () => {
  const nowDesktop = isDesktopViewport();
  if (Math.abs(window.innerWidth - lastViewportWidth) > 40 || nowDesktop !== lastWasDesktop) {
    lastViewportWidth = window.innerWidth;
    lastWasDesktop = nowDesktop;

    const grid = document.getElementById("gallery-grid");
    if (grid) {
      lockedGridMinHeight = 0;
      grid.style.minHeight = "";
      if (state.activeTab === "thu-vien") syncDesktopGalleryLock();
    }

    const matchList = document.getElementById("match-history-list");
    if (matchList) {
      lockedMatchGridMinHeight = 0;
      matchList.style.minHeight = "";
      if (state.activeTab === "thanh-tich") syncDesktopMatchLock();
    }

    const mediaGrid = document.getElementById("media-activities-grid");
    if (mediaGrid) {
      lockedMediaGridMinHeight = 0;
      mediaGrid.style.minHeight = "";
      if (state.activeTab === "su-kien") syncDesktopMediaLock();
    }
  }
});

function changeGalleryPage(newPage) {
  const grid = document.getElementById("gallery-grid");
  const desktop = isDesktopGallery();

  if (desktop && grid && grid.children.length === GALLERY_PAGE_SIZE && grid.offsetHeight > 0) {
    lockedGridMinHeight = grid.offsetHeight;
  }

  const mobileTargetY = !desktop && grid
    ? Math.max(0, Math.round(grid.getBoundingClientRect().top + window.scrollY - 80))
    : null;

  state.galleryPage = newPage;
  renderGallery();

  if (desktop) {
    if (grid && lockedGridMinHeight > 0) {
      grid.style.minHeight = `${lockedGridMinHeight}px`;
    }
  } else if (grid && mobileTargetY !== null) {
    grid.style.minHeight = "";
    window.scrollTo(0, mobileTargetY);
  }
}

function renderGallery() {
  const filterBar = document.getElementById("gallery-filter-bar");
  const grid = document.getElementById("gallery-grid");
  const paginationEl = document.getElementById("gallery-pagination");

  if (filterBar) {
    filterBar.innerHTML = GALLERY_CATEGORIES.map(cat => {
      const active = state.galleryFilter === cat;
      return `
        <button type="button" data-gallery-cat="${cat}"
          class="shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
            active
              ? "bg-roseWarm text-white border-roseWarm shadow-pastel"
              : "bg-white text-cocoa border-pastelPink/60 hover:bg-blushSoft hover:text-roseWarm"
          }">
          ${cat}
        </button>
      `;
    }).join("");

    filterBar.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.galleryFilter = btn.dataset.galleryCat;
        state.galleryPage = 1;
        if (grid) grid.style.minHeight = "";
        renderGallery();
      });
    });
  }

  const filtered = getFilteredGallery();
  const totalPages = Math.max(1, Math.ceil(filtered.length / GALLERY_PAGE_SIZE));
  if (state.galleryPage > totalPages) state.galleryPage = totalPages;
  if (state.galleryPage < 1) state.galleryPage = 1;

  const startIndex = (state.galleryPage - 1) * GALLERY_PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + GALLERY_PAGE_SIZE);

  if (grid) {
    grid.style.overflowAnchor = "none";
    grid.classList.add("content-start", "items-start");

    grid.innerHTML = pageItems.map((item, idx) => {
      const globalIndex = startIndex + idx;
      return `
        <div data-gallery-idx="${globalIndex}"
             class="group cursor-pointer rounded-2xl sm:rounded-[1.8rem] bg-white p-2 sm:p-3 border border-pastelPink/50 shadow-pastel hover:shadow-pastelHover hover:-translate-y-1 transition-shadow duration-300 flex flex-col justify-between">
          <div class="rounded-xl sm:rounded-[1.35rem] overflow-hidden relative">
            ${buildArtworkHTML(item, "aspect-[4/3]")}
            <span class="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] sm:text-[11px] font-extrabold text-roseWarm shadow-sm line-clamp-1 max-w-[85%]">
              ${item.category}
            </span>
            <span class="hidden sm:inline-block absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-berryDark/65 text-[11px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
              🔍 Xem lớn
            </span>
          </div>
          <div class="pt-2.5 sm:pt-3.5 px-1 sm:px-1.5 pb-1 space-y-1">
            <div class="flex items-center justify-between gap-1.5">
              <h3 class="font-display font-bold text-xs sm:text-base text-cocoa group-hover:text-roseWarm transition-colors line-clamp-1">
                ${item.title}
              </h3>
              <span class="hidden sm:inline text-[11px] font-bold text-cocoaLight shrink-0">${item.date}</span>
            </div>
            <p class="text-[11px] sm:text-xs text-cocoaLight line-clamp-2 leading-relaxed min-h-[2rem] sm:min-h-[2.4rem]">
              ${item.caption}
            </p>
          </div>
        </div>
      `;
    }).join("");

    syncDesktopGalleryLock();

    grid.querySelectorAll("[data-gallery-idx]").forEach(card => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.galleryIdx);
        openLightbox(filtered, idx);
      });
    });
  }

  renderSmartPagination({
    containerEl: paginationEl,
    currentPage: state.galleryPage,
    totalPages,
    prefix: "gallery",
    onPageChange: changeGalleryPage
  });
}

function openLightbox(items, startIndex) {
  state.lightboxItems = items;
  state.lightboxIndex = startIndex;
  updateLightboxView();
  const modal = document.getElementById("photo-lightbox");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("photo-lightbox");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

function updateLightboxView() {
  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;
  document.getElementById("lightbox-media").innerHTML = buildArtworkHTML(item, "w-full h-full");
  document.getElementById("lightbox-category").textContent = item.category || "Khoảnh khắc sự kiện 🎀";
  document.getElementById("lightbox-title").textContent = item.title || "forshi";
  document.getElementById("lightbox-caption").textContent = item.caption || "";
}

// ==================== 5. LỊCH SÁNG ĐÈN & KHO SỰ KIỆN, TRAILER, JOB (MỚI NHẤT → QUÁ KHỨ) ====================
function renderGlowingCalendar({ containerId, titleId, year, month, dataMap, selectedKey, onSelect, prefixTitle = "" }) {
  const grid = document.getElementById(containerId);
  const title = document.getElementById(titleId);
  if (!grid || !title) return;

  title.textContent = `${prefixTitle}Tháng ${month + 1}, ${year}`;

  const firstDayRaw = new Date(year, month, 1).getDay();
  const startOffset = (firstDayRaw + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = "";
  for (let i = 0; i < startOffset; i++) {
    html += `<div class="aspect-square rounded-xl bg-transparent"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = formatDateKey(year, month, day);
    const hasItem = Boolean(dataMap[key]);
    const isSelected = key === selectedKey;

    if (hasItem) {
      html += `
        <button type="button" data-date-key="${key}"
          class="relative aspect-square rounded-2xl flex flex-col items-center justify-center font-display font-extrabold text-sm sm:text-base transition-all duration-200 cursor-pointer
          ${isSelected
            ? "bg-gradient-to-br from-[#FFD1E3] to-fairyPink text-berryDark scale-105 shadow-fairyGlowActive"
            : "bg-fairyPink/90 hover:bg-fairyLight text-berryDark shadow-fairyGlow hover:scale-105"
          }">
          <span>${day}</span>
          <span class="w-4 h-[2.5px] rounded-full bg-white mt-1 shadow-sm"></span>
        </button>
      `;
    } else {
      html += `
        <div class="aspect-square rounded-2xl bg-berryCell/90 text-white/20 flex items-center justify-center font-display font-semibold text-xs sm:text-sm select-none border border-white/[0.03]">
          ${day}
        </div>
      `;
    }
  }

  grid.innerHTML = html;

  grid.querySelectorAll("button[data-date-key]").forEach(btn => {
    btn.addEventListener("click", () => {
      onSelect(btn.dataset.dateKey);
    });
  });
}

function renderEventsSection() {
  renderGlowingCalendar({
    containerId: "event-calendar-grid",
    titleId: "event-calendar-title",
    year: state.eventYear,
    month: state.eventMonth,
    dataMap: EVENTS_DATA,
    selectedKey: state.selectedEventDate,
    onSelect: (dateKey) => {
      state.selectedEventDate = dateKey;
      renderEventsSection();
    }
  });

  const quickPills = document.getElementById("event-quick-pills");
  const monthPrefix = `${state.eventYear}-${String(state.eventMonth + 1).padStart(2, "0")}-`;
  const monthEventKeys = Object.keys(EVENTS_DATA).filter(k => k.startsWith(monthPrefix)).sort().reverse();

  if (quickPills) {
    if (monthEventKeys.length === 0) {
      quickPills.innerHTML = `<span class="text-xs text-white/45 italic">Tháng này chưa có lịch sự kiện nào được ghi nhận.</span>`;
    } else {
      quickPills.innerHTML = monthEventKeys.map(k => {
        const ev = EVENTS_DATA[k];
        const dayNum = k.split("-")[2];
        const isSelected = k === state.selectedEventDate;
        const statusLabel = ev.status === "past" ? "Đã diễn ra" : "Sắp diễn ra";
        return `
          <button type="button" data-quick-event="${k}"
            class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              isSelected
                ? "bg-fairyPink text-berryDark border-white shadow-sm"
                : "bg-berryCell text-pastelPink border-roseWarm/30 hover:bg-roseWarm/30"
            }">
            Ngày ${dayNum} · ${statusLabel}
          </button>
        `;
      }).join("");

      quickPills.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
          state.selectedEventDate = btn.dataset.quickEvent;
          renderEventsSection();
        });
      });
    }
  }

  renderEventDetailPanel();
}

function renderEventDetailPanel() {
  const panel = document.getElementById("event-detail-panel");
  if (!panel) return;

  const ev = EVENTS_DATA[state.selectedEventDate];
  if (!ev) {
    panel.innerHTML = `
      <div class="py-12 text-center space-y-3">
        <div class="text-4xl">✨</div>
        <h3 class="font-display text-lg font-bold text-cocoa">Hãy chọn một ngày sáng đèn nhé!</h3>
        <p class="text-sm text-cocoaLight">Thông tin chi tiết, địa điểm trên Google Maps và ảnh sự kiện (nếu đã diễn ra) sẽ hiện ở đây.</p>
      </div>
    `;
    return;
  }

  const isPast = ev.status === "past";
  const mapEmbedUrl = (ev.mapEmbedUrl && ev.mapEmbedUrl.includes("google.com/maps/embed"))
    ? ev.mapEmbedUrl
    : `https://maps.google.com/maps?q=${encodeURIComponent(ev.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  panel.innerHTML = `
    <div class="space-y-5 animate-fadeInUp">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="space-y-1.5">
          <div class="inline-flex items-center gap-2">
            <span class="px-3.5 py-1 rounded-full text-xs font-extrabold ${
              isPast
                ? "bg-blushSoft text-roseDeep border border-pastelPink"
                : "bg-emerald-50 text-emerald-700 border border-emerald-200"
            }">
              ${isPast ? "🎀 Đã diễn ra" : "🌟 Sắp diễn ra"}
            </span>
            <span class="text-xs font-bold text-cocoaLight">📅 ${ev.dateText}</span>
          </div>
          <h3 class="font-display text-xl sm:text-2xl font-bold text-cocoa leading-snug">
            ${ev.title}
          </h3>
        </div>
      </div>

      <div class="rounded-2xl bg-blush p-4 border border-pastelPink/40 space-y-2">
        <p class="text-sm text-cocoaLight leading-relaxed">${ev.description}</p>
        <div class="flex items-start gap-2 pt-1 text-xs sm:text-sm font-bold text-cocoa">
          <span class="text-roseWarm text-base leading-none">📍</span>
          <span>${ev.venue}</span>
        </div>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold uppercase tracking-wider text-roseWarm flex items-center gap-1.5">
            🗺️ Bản đồ địa điểm cụ thể
          </span>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapQuery)}"
             target="_blank" rel="noopener noreferrer"
             class="text-xs font-bold text-roseWarm hover:underline">
            Mở trong Google Maps ↗
          </a>
        </div>
        <div class="w-full h-56 sm:h-60 rounded-2xl overflow-hidden border border-pastelPink/60 shadow-inner bg-blushSoft">
          <iframe
            title="Bản đồ ${ev.title}"
            src="${mapEmbedUrl}"
            class="w-full h-full border-0"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>

      ${isPast && ev.photos && ev.photos.length > 0 ? `
        <div class="pt-3 border-t border-pastelPink/40 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h4 class="font-display text-base font-bold text-cocoa flex items-center gap-1.5">
                <span>📸</span> Khoảnh khắc sự kiện
              </h4>
              <p class="text-xs text-cocoaLight">Lướt ngang hoặc bấm vào từng ảnh để xem phóng to</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button id="event-strip-prev" type="button" aria-label="Lướt ảnh sang trái"
                class="w-9 h-9 rounded-full bg-blushSoft hover:bg-pastelPink/60 text-roseWarm flex items-center justify-center transition-colors shadow-sm">
                ←
              </button>
              <button id="event-strip-next" type="button" aria-label="Lướt ảnh sang phải"
                class="w-9 h-9 rounded-full bg-roseWarm hover:bg-roseDeep text-white flex items-center justify-center transition-colors shadow-sm">
                →
              </button>
            </div>
          </div>

          <div id="event-photo-strip" class="flex gap-3 overflow-x-auto pb-2.5 pastel-scroll snap-x snap-mandatory">
            ${ev.photos.map((photo, idx) => `
              <div data-event-photo-idx="${idx}"
                   class="group snap-start shrink-0 w-44 sm:w-48 cursor-pointer rounded-2xl bg-blush p-2 border border-pastelPink/50 hover:border-roseWarm transition-all">
                <div class="rounded-xl overflow-hidden">
                  ${buildArtworkHTML(photo, "aspect-[16/10]")}
                </div>
                <p class="mt-2 text-xs font-bold text-cocoa truncate group-hover:text-roseWarm">
                  ${photo.title}
                </p>
              </div>
            `).join("")}
          </div>
        </div>
      ` : `
        <div class="rounded-2xl bg-blushSoft/55 border border-dashed border-pastelPink px-4 py-3 text-xs font-semibold text-cocoaLight flex items-center gap-2">
          <span>🎀</span>
          <span>Khung lướt ảnh kỷ niệm sự kiện có thể bổ sung trực tiếp qua Supabase hoặc file api.js nhé!</span>
        </div>
      `}
    </div>
  `;

  if (isPast && ev.photos && ev.photos.length > 0) {
    const strip = document.getElementById("event-photo-strip");
    const prevBtn = document.getElementById("event-strip-prev");
    const nextBtn = document.getElementById("event-strip-next");

    if (prevBtn && strip) {
      prevBtn.addEventListener("click", () => strip.scrollBy({ left: -220, behavior: "smooth" }));
    }
    if (nextBtn && strip) {
      nextBtn.addEventListener("click", () => strip.scrollBy({ left: 220, behavior: "smooth" }));
    }

    panel.querySelectorAll("[data-event-photo-idx]").forEach(el => {
      el.addEventListener("click", () => {
        const idx = Number(el.dataset.eventPhotoIdx);
        const enrichedPhotos = ev.photos.map(p => ({ ...p, category: ev.title }));
        openLightbox(enrichedPhotos, idx);
      });
    });
  }
}

const MEDIA_CATEGORIES = ["Tất cả", "Offline & Watch Party", "Trailer & Media", "Gameshow & Talkshow", "Chiến dịch/Job"];

function getFilteredMediaActivities() {
  return MEDIA_EVENTS_DATA
    .filter(item => {
      if (state.mediaCategory !== "Tất cả" && item.category !== state.mediaCategory) return false;
      if (state.mediaYear !== "Tất cả" && item.year !== state.mediaYear) return false;
      return true;
    })
    .sort((a, b) => getSortableDateKey(b).localeCompare(getSortableDateKey(a))); // Mới nhất -> Quá khứ
}

function syncDesktopMediaLock() {
  const gridEl = document.getElementById("media-activities-grid");
  if (!gridEl) return;

  const totalPages = Math.max(1, Math.ceil(getFilteredMediaActivities().length / MEDIA_PAGE_SIZE));

  if (!isDesktopViewport() || totalPages <= 1) {
    gridEl.style.minHeight = "";
    return;
  }

  requestAnimationFrame(() => {
    if (gridEl.children.length === MEDIA_PAGE_SIZE && gridEl.offsetHeight > 0) {
      lockedMediaGridMinHeight = gridEl.offsetHeight;
    }
    if (lockedMediaGridMinHeight > 0) {
      gridEl.style.minHeight = `${lockedMediaGridMinHeight}px`;
    }
  });
}

function changeMediaPage(newPage) {
  const gridEl = document.getElementById("media-activities-grid");
  const desktop = isDesktopViewport();

  if (desktop && gridEl && gridEl.children.length === MEDIA_PAGE_SIZE && gridEl.offsetHeight > 0) {
    lockedMediaGridMinHeight = gridEl.offsetHeight;
  }

  const mobileTargetY = !desktop && gridEl
    ? Math.max(0, Math.round(gridEl.getBoundingClientRect().top + window.scrollY - 80))
    : null;

  state.mediaPage = newPage;
  renderMediaActivities();

  if (desktop) {
    if (gridEl && lockedMediaGridMinHeight > 0) {
      gridEl.style.minHeight = `${lockedMediaGridMinHeight}px`;
    }
  } else if (gridEl && mobileTargetY !== null) {
    gridEl.style.minHeight = "";
    window.scrollTo(0, mobileTargetY);
  }
}

function renderMediaActivities() {
  const pillsEl = document.getElementById("media-category-pills");
  const gridEl = document.getElementById("media-activities-grid");
  const paginationEl = document.getElementById("media-pagination");

  if (pillsEl) {
    pillsEl.innerHTML = MEDIA_CATEGORIES.map(cat => {
      const active = state.mediaCategory === cat;
      return `
        <button type="button" data-media-cat="${cat}"
          class="shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
            active
              ? "bg-roseWarm text-white border-roseWarm shadow-pastel"
              : "bg-white text-cocoa border-pastelPink/60 hover:bg-blushSoft hover:text-roseWarm"
          }">
          ${cat}
        </button>
      `;
    }).join("");

    pillsEl.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mediaCategory = btn.dataset.mediaCat;
        state.mediaPage = 1;
        lockedMediaGridMinHeight = 0;
        if (gridEl) gridEl.style.minHeight = "";
        renderMediaActivities();
      });
    });
  }

  const filtered = getFilteredMediaActivities();
  const totalPages = Math.max(1, Math.ceil(filtered.length / MEDIA_PAGE_SIZE));
  if (state.mediaPage > totalPages) state.mediaPage = totalPages;
  if (state.mediaPage < 1) state.mediaPage = 1;

  const startIndex = (state.mediaPage - 1) * MEDIA_PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + MEDIA_PAGE_SIZE);

  if (gridEl) {
    gridEl.style.overflowAnchor = "none";

    if (filtered.length === 0) {
      gridEl.style.minHeight = "";
      gridEl.innerHTML = `
        <div class="col-span-full rounded-3xl bg-white border border-pastelPink/50 p-8 text-center space-y-2">
          <div class="text-2xl">🎬</div>
          <p class="text-sm font-bold text-cocoa">Chưa có hoạt động nào trong danh mục và năm này.</p>
        </div>
      `;
      if (paginationEl) paginationEl.innerHTML = "";
      return;
    }

    gridEl.classList.add("content-start", "items-start");

    gridEl.innerHTML = pageItems.map(item => `
      <article class="group rounded-[1.6rem] bg-white border border-pastelPink/50 shadow-pastel hover:shadow-pastelHover transition-shadow p-3 flex flex-row md:flex-col gap-3 items-center md:items-stretch">
        <div class="w-28 sm:w-36 md:w-full shrink-0 rounded-2xl overflow-hidden relative">
          ${buildArtworkHTML(item, "aspect-[16/9]")}
          <span class="hidden md:inline-block absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[10px] font-extrabold text-roseWarm shadow-sm">
            ${item.category}
          </span>
        </div>

        <div class="flex-1 flex flex-col justify-between space-y-1.5 min-w-0 md:px-1 md:pb-1">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-cocoaLight">
              <span class="text-roseWarm">📅 ${item.date}</span>
              <span class="md:hidden px-2 py-0.5 rounded-full bg-blushSoft text-roseDeep text-[10px] font-extrabold">${item.category}</span>
            </div>
            <h3 class="font-display font-bold text-sm sm:text-base text-cocoa leading-snug line-clamp-2 md:min-h-[2.75rem]">
              ${item.title}
            </h3>
            <p class="text-xs text-cocoaLight leading-relaxed line-clamp-2 md:line-clamp-3 md:min-h-[3.75rem]">
              ${item.role}
            </p>
          </div>

          <div class="pt-1.5 border-t border-pastelPink/30 text-[11px] font-bold text-roseWarm truncate">
            📍 ${item.location}
          </div>
        </div>
      </article>
    `).join("");

    syncDesktopMediaLock();
  }

  renderSmartPagination({
    containerEl: paginationEl,
    currentPage: state.mediaPage,
    totalPages,
    prefix: "media",
    onPageChange: changeMediaPage
  });
}

// ==================== 6. TIKTOK LIVE (2 CHẾ ĐỘ SUPABASE) & LỊCH SỬ LIVE ====================
function renderTikTokLiveSection() {
  const rawHandle = (TIKTOK_PROFILE_DATA.handle || "@shizukamoctinh").trim();
  const cleanHandle = rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`;
  const liveRoomUrl = `https://www.tiktok.com/${cleanHandle}/live`;
  const profileUrl =
    TIKTOK_PROFILE_DATA.tiktokUrl && TIKTOK_PROFILE_DATA.tiktokUrl !== "https://www.tiktok.com/"
      ? TIKTOK_PROFILE_DATA.tiktokUrl
      : `https://www.tiktok.com/${cleanHandle}`;

  const badgeEl = document.getElementById("live-status-badge");
  const badgeDot = document.getElementById("live-badge-dot");
  const badgeLabel = document.getElementById("live-badge-label");
  const navDot = document.getElementById("nav-live-dot");

  if (state.isLiveDemo) {
    if (badgeEl) badgeEl.className = "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-roseWarm text-white shadow-sm";
    if (badgeDot) badgeDot.className = "w-2 h-2 rounded-full bg-white animate-ping";
    if (badgeLabel) badgeLabel.textContent = "Đang Live";
    if (navDot) navDot.className = "w-2 h-2 rounded-full bg-roseWarm animate-ping";
  } else {
    if (badgeEl) badgeEl.className = "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-blushSoft text-cocoaLight";
    if (badgeDot) badgeDot.className = "w-2 h-2 rounded-full bg-cocoaLight/50";
    if (badgeLabel) badgeLabel.textContent = "Offline";
    if (navDot) navDot.className = "w-2 h-2 rounded-full bg-pastelPink";
  }

  const statusCard = document.getElementById("live-status-card");
  if (statusCard) {
    if (state.isLiveDemo) {
      statusCard.innerHTML = `
        <div class="relative bg-gradient-to-br from-berryDark via-[#2D1F28] to-[#4A2B3D] p-6 sm:p-8 text-white h-full flex flex-col justify-between gap-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-roseWarm text-white text-xs font-extrabold tracking-wide shadow-fairyGlow">
              <span class="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
              <span>SHIZUKA ĐANG LIVE</span>
            </div>
            <span class="px-3 py-1 rounded-full bg-white/10 text-pastelPink text-xs font-bold">
              👀 ${TIKTOK_PROFILE_DATA.liveViewersDemo}
            </span>
          </div>

          <div class="rounded-3xl bg-white/5 border border-pastelPink/25 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
            <div class="relative shrink-0">
              <div class="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-roseWarm to-fairyLight shadow-fairyGlow">
                <div class="w-full h-full rounded-full bg-blushSoft flex items-center justify-center text-3xl">🎀</div>
              </div>
              <span class="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-roseWarm text-[10px] font-extrabold text-white">LIVE</span>
            </div>
            <div class="text-center sm:text-left space-y-1.5 flex-1">
              <span class="text-xs font-bold text-pastelPink">🎮 ${TIKTOK_PROFILE_DATA.liveGameDemo}</span>
              <h3 class="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                ${TIKTOK_PROFILE_DATA.liveTitleDemo}
              </h3>
              <p class="text-xs text-white/70">
                TikTok không cho phép phát trực tiếp video live trong iframe ngoài nên bạn có thể bấm nút bên dưới để mở thẳng phòng live của Shi nhé!
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <a href="${liveRoomUrl}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-fairyPink to-roseWarm hover:from-roseWarm hover:to-roseDeep text-white font-display font-bold text-sm shadow-fairyGlow transition-all hover:-translate-y-0.5">
              <span>🎥 Xem trực tiếp trên TikTok</span>
              <span>↗</span>
            </a>
            <button type="button" id="copy-tiktok-btn"
               class="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-pastelPink text-xs font-bold transition-colors">
              📋 Sao chép ID ${cleanHandle}
            </button>
          </div>
        </div>
      `;
    } else {
      statusCard.innerHTML = `
        <div class="p-6 sm:p-8 h-full flex flex-col justify-between gap-6 bg-gradient-to-br from-white via-blush to-blushSoft/60">
          <div class="flex items-center justify-between gap-3">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blushSoft border border-pastelPink text-cocoaLight text-xs font-extrabold">
              <span class="w-2.5 h-2.5 rounded-full bg-pastelPink"></span>
              HIỆN ĐANG OFFLINE
            </span>
            <span class="text-xs font-bold text-cocoaLight">🌙 Nghỉ ngơi nạp năng lượng</span>
          </div>

          <div class="rounded-3xl bg-white border border-pastelPink/50 p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
            <div class="w-20 h-20 rounded-full bg-blushSoft border-2 border-pastelPink flex items-center justify-center text-3xl shrink-0">
              💤
            </div>
            <div class="text-center sm:text-left space-y-1.5">
              <h3 class="font-display text-xl font-bold text-cocoa">
                Shi hiện đang nghỉ ngơi 🎀
              </h3>
              <p class="text-sm text-cocoaLight leading-relaxed">
                ${TIKTOK_PROFILE_DATA.lastStreamNote}. Khi nào Shi mở live xong, ngày hôm đó sẽ tự động bật đèn hồng rực rỡ trên Lịch sử Live bên dưới!
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <a href="${profileUrl}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-roseWarm hover:bg-roseDeep text-white font-display font-bold text-sm shadow-pastel transition-all">
              <span>✨ Ghé kênh TikTok của Shi</span>
              <span>↗</span>
            </a>
            <button type="button" id="copy-tiktok-btn"
               class="px-4 py-3 rounded-2xl bg-blushSoft hover:bg-pastelPink/50 text-cocoa text-xs font-bold transition-colors">
              📋 Sao chép ID ${cleanHandle}
            </button>
          </div>
        </div>
      `;
    }

    const copyBtn = document.getElementById("copy-tiktok-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const tempInput = document.createElement("input");
        tempInput.value = cleanHandle;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          document.execCommand("copy");
          showToast(`Đã sao chép ID ${cleanHandle} rồi nhé!`);
        } catch (e) {
          showToast(`ID TikTok của Shi: ${cleanHandle}`);
        }
        document.body.removeChild(tempInput);
      });
    }
  }

  const profileCard = document.getElementById("tiktok-profile-card");
  if (profileCard) {
    profileCard.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-berryDark text-fairyPink flex items-center justify-center font-display font-extrabold text-xl shadow-sm">
            ♪
          </div>
          <div>
            <h3 class="font-display font-bold text-base text-cocoa">${TIKTOK_PROFILE_DATA.displayName}</h3>
            <p class="text-xs font-bold text-roseWarm">${cleanHandle}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white p-3.5 border border-pastelPink/50 text-center">
            <div class="font-display text-xl font-extrabold text-cocoa">${TIKTOK_PROFILE_DATA.followers}</div>
            <div class="text-[11px] font-bold text-cocoaLight">Người theo dõi</div>
          </div>
          <div class="rounded-2xl bg-white p-3.5 border border-pastelPink/50 text-center">
            <div class="font-display text-xl font-extrabold text-roseWarm">${TIKTOK_PROFILE_DATA.likes}</div>
            <div class="text-[11px] font-bold text-cocoaLight">Lượt thích</div>
          </div>
        </div>
      </div>

      <div class="rounded-2xl bg-white/90 p-4 border border-pastelPink/50 space-y-1">
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-roseWarm">⏰ Khung giờ live quen thuộc</div>
        <div class="text-sm font-bold text-cocoa">${TIKTOK_PROFILE_DATA.usualSchedule}</div>
      </div>
    `;
  }

  renderGlowingCalendar({
    containerId: "live-calendar-grid",
    titleId: "live-calendar-title",
    year: state.liveYear,
    month: state.liveMonth,
    dataMap: LIVE_HISTORY_DATA,
    selectedKey: state.selectedLiveDate,
    prefixTitle: "Lịch sử Live · ",
    onSelect: (dateKey) => {
      state.selectedLiveDate = dateKey;
      renderTikTokLiveSection();
    }
  });

  renderLiveDetailPanel();
}

function renderLiveDetailPanel() {
  const panel = document.getElementById("live-detail-panel");
  if (!panel) return;

  const session = LIVE_HISTORY_DATA[state.selectedLiveDate];
  if (!session) {
    panel.innerHTML = `
      <div class="py-10 text-center space-y-2.5">
        <div class="text-3xl">🎥</div>
        <h3 class="font-display text-lg font-bold text-cocoa">Chọn một ngày sáng đèn trên Lịch sử Live</h3>
        <p class="text-sm text-cocoaLight">Thông tin ngày live, thời lượng và ghi chú buổi phát sóng của Shi sẽ hiển thị gọn gàng tại đây.</p>
      </div>
    `;
    return;
  }

  const monthPrefix = `${state.liveYear}-${String(state.liveMonth + 1).padStart(2, "0")}-`;
  const totalSessionsInMonth = Object.keys(LIVE_HISTORY_DATA).filter(k => k.startsWith(monthPrefix)).length;

  panel.innerHTML = `
    <div class="space-y-5 animate-fadeInUp">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blushSoft border border-pastelPink text-roseWarm text-xs font-extrabold">
          ✨ Nhật ký buổi Live
        </span>
        <span class="text-xs font-bold text-cocoaLight bg-blush px-3 py-1 rounded-full">
          Tháng ${state.liveMonth + 1}: <strong class="text-roseWarm">${totalSessionsInMonth}</strong> buổi live
        </span>
      </div>

      <div class="space-y-2">
        <h3 class="font-display text-xl sm:text-2xl font-bold text-cocoa leading-snug">
          ${session.title}
        </h3>
        <p class="text-sm text-cocoaLight leading-relaxed">
          ${session.note}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-2xl bg-blush p-4 border border-pastelPink/40">
          <div class="text-[11px] font-bold text-cocoaLight">📅 Ngày phát sóng</div>
          <div class="font-display font-bold text-sm text-cocoa mt-1">${session.dateText}</div>
        </div>
        <div class="rounded-2xl bg-blush p-4 border border-pastelPink/40">
          <div class="text-[11px] font-bold text-cocoaLight">⏱️ Thời lượng live</div>
          <div class="font-display font-bold text-sm text-roseWarm mt-1">${session.duration}</div>
          <div class="text-[11px] text-cocoaLight">${session.timeRange}</div>
        </div>
        <div class="rounded-2xl bg-blush p-4 border border-pastelPink/40">
          <div class="text-[11px] font-bold text-cocoaLight">🎀 Chủ đề buổi live</div>
          <div class="font-display font-bold text-sm text-cocoa mt-1">${session.topic}</div>
        </div>
      </div>
    </div>
  `;
}

// ==================== SỰ KIỆN TƯƠNG TÁC ====================
function initInteractions() {
  document.querySelectorAll("[data-tab-target]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(el.dataset.tabTarget, true);
    });
  });

  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "");
    switchTab(hashTab || "ho-so", false);
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!mobileMenu.classList.contains("hidden") && !mobileMenu.contains(e.target) && !mobileBtn.contains(e.target)) {
        mobileMenu.classList.add("hidden");
      }
    });
  }

  document.getElementById("media-year-select")?.addEventListener("change", (e) => {
    state.mediaYear = e.target.value;
    state.mediaPage = 1;
    lockedMediaGridMinHeight = 0;
    const gridEl = document.getElementById("media-activities-grid");
    if (gridEl) gridEl.style.minHeight = "";
    renderMediaActivities();
  });

  document.getElementById("event-prev-month")?.addEventListener("click", () => {
    state.eventMonth--;
    if (state.eventMonth < 0) { state.eventMonth = 11; state.eventYear--; }
    renderEventsSection();
  });
  document.getElementById("event-next-month")?.addEventListener("click", () => {
    state.eventMonth++;
    if (state.eventMonth > 11) { state.eventMonth = 0; state.eventYear++; }
    renderEventsSection();
  });

  document.getElementById("live-prev-month")?.addEventListener("click", () => {
    state.liveMonth--;
    if (state.liveMonth < 0) { state.liveMonth = 11; state.liveYear--; }
    renderTikTokLiveSection();
  });
  document.getElementById("live-next-month")?.addEventListener("click", () => {
    state.liveMonth++;
    if (state.liveMonth > 11) { state.liveMonth = 0; state.liveYear++; }
    renderTikTokLiveSection();
  });

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("photo-lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "photo-lightbox") closeLightbox();
  });
  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    updateLightboxView();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    updateLightboxView();
  });
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("photo-lightbox");
    if (modal && !modal.classList.contains("hidden")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") document.getElementById("lightbox-prev")?.click();
      if (e.key === "ArrowRight") document.getElementById("lightbox-next")?.click();
    }
  });
}

// Khởi chạy ứng dụng
window.addEventListener("DOMContentLoaded", async () => {
  try {
    await syncFromSupabaseIfAvailable();
    if (typeof window.INITIAL_LIVE_STATE === "boolean") {
      state.isLiveDemo = window.INITIAL_LIVE_STATE;
    }

    const eventKeys = Object.keys(EVENTS_DATA).sort();
    if (eventKeys.length > 0) {
      const latestEventKey = eventKeys[eventKeys.length - 1];
      state.selectedEventDate = latestEventKey;
      const [ey, em] = latestEventKey.split("-").map(Number);
      if (ey && em) {
        state.eventYear = ey;
        state.eventMonth = em - 1;
      }
    }

    const liveKeys = Object.keys(LIVE_HISTORY_DATA).sort();
    if (liveKeys.length > 0) {
      const latestLiveKey = liveKeys[liveKeys.length - 1];
      state.selectedLiveDate = latestLiveKey;
      const [ly, lm] = latestLiveKey.split("-").map(Number);
      if (ly && lm) {
        state.liveYear = ly;
        state.liveMonth = lm - 1;
      }
    }

    renderProfile();
    renderAchievements();
    renderMatchHistory();
    renderGallery();
    renderEventsSection();
    renderMediaActivities();
    renderTikTokLiveSection();
    initInteractions();

    const initialHash = window.location.hash.replace("#", "");
    switchTab(VALID_TABS.includes(initialHash) ? initialHash : "ho-so", false);
  } catch (err) {
    console.error("Lỗi khởi tạo forshi:", err);
  }
});
