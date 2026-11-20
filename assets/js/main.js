/* =========================================================================
   LOGIC GIAO DIỆN & TƯƠNG TÁC CHÍNH CHO FORSHI (6 TAB ĐỘC LẬP + DỮ LIỆU THẬT)
   ========================================================================= */

const MATCH_PAGE_SIZE = 5;   // Lịch sử thi đấu: 1 cột x 5 hàng (cả Laptop & Điện thoại)
const GALLERY_PAGE_SIZE = 6; // Thư viện ảnh: 6 ảnh / 1 trang (2x3 mobile, 3x2 laptop)
const MEDIA_PAGE_SIZE = 6;   // Sự kiện, Trailer & Job: 6 thẻ / 1 trang (2 hàng x 3 cột laptop)
const VALID_TABS = ["ho-so", "thanh-tich", "thu-vien", "su-kien", "tiktok-live", "am-nhac"];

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

// ==================== BỘ PHÂN TRANG THÔNG MINH (1 2 … 6 | 1 … 4 5 6 … 16) ====================
function buildSmartPageTokens(currentPage, totalPages) {
  if (totalPages <= 4) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const start = Math.max(1, currentPage - 1);
  const end = Math.min(totalPages, currentPage + 1);
  const tokens = [];

  // Luôn ghim trang 1 ở đầu
  if (start > 1) {
    tokens.push(1);
    if (start > 2) tokens.push("...");
  }

  // Trang đang mở nằm giữa trang trước và trang sau
  for (let p = start; p <= end; p++) {
    tokens.push(p);
  }

  // Luôn ghim trang cuối cùng ở đuôi
  if (end < totalPages) {
    if (end < totalPages - 1) tokens.push("...");
    tokens.push(totalPages);
  }

  return tokens;
}

function renderSmartPagination({ containerEl, currentPage, totalPages, prefix, onPageChange }) {
  if (!containerEl) return;

  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;
  const tokens = buildSmartPageTokens(currentPage, totalPages);

  const tokensHTML = tokens.map(token => {
    if (token === "...") {
      return `<span class="px-0.5 sm:px-1 text-xs sm:text-sm font-extrabold text-cocoaLight select-none">…</span>`;
    }
    const isCurrent = token === currentPage;
    return `
      <button type="button" data-${prefix}-page="${token}"
        class="w-7 h-7 sm:w-9 sm:h-9 shrink-0 rounded-full font-display font-bold text-xs sm:text-sm transition-colors ${
          isCurrent
            ? "bg-roseWarm text-white shadow-sm"
            : "bg-white text-cocoa border border-pastelPink/60 hover:bg-blushSoft hover:text-roseWarm"
        }">
        ${token}
      </button>
    `;
  }).join("");

  containerEl.innerHTML = `
    <div class="flex flex-col items-center gap-1.5">
      <div class="inline-flex flex-nowrap items-center gap-1 sm:gap-2 bg-white/95 px-2.5 sm:px-4 py-2 rounded-full border border-pastelPink/60 shadow-sm max-w-full">
        <button id="${prefix}-page-prev" type="button" aria-label="Trang trước" ${isFirst ? "disabled" : ""}
          class="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center font-bold text-sm sm:text-base transition-colors shadow-sm ${
            isFirst
              ? "bg-blushSoft/60 text-pastelPink cursor-not-allowed"
              : "bg-blushSoft hover:bg-pastelPink/60 text-roseWarm cursor-pointer"
          }">
          ←
        </button>

        <div class="flex flex-nowrap items-center gap-1 sm:gap-1.5 px-0.5">
          ${tokensHTML}
        </div>

        <span class="hidden sm:inline whitespace-nowrap text-xs font-extrabold text-cocoaLight px-1.5">
          Trang <strong class="text-roseWarm">${currentPage}</strong> / ${totalPages}
        </span>

        <button id="${prefix}-page-next" type="button" aria-label="Trang tiếp theo" ${isLast ? "disabled" : ""}
          class="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center font-bold text-sm sm:text-base transition-colors shadow-sm ${
            isLast
              ? "bg-blushSoft/60 text-pastelPink cursor-not-allowed"
              : "bg-roseWarm hover:bg-roseDeep text-white cursor-pointer"
          }">
          →
        </button>
      </div>

      <span class="sm:hidden text-[11px] font-extrabold text-cocoaLight whitespace-nowrap">
        Trang <strong class="text-roseWarm">${currentPage}</strong> / ${totalPages}
      </span>
    </div>
  `;

  document.getElementById(`${prefix}-page-prev`)?.addEventListener("click", () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  });

  document.getElementById(`${prefix}-page-next`)?.addEventListener("click", () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  });

  containerEl.querySelectorAll(`[data-${prefix}-page]`).forEach(btn => {
    btn.addEventListener("click", () => {
      const targetPage = Number(btn.getAttribute(`data-${prefix}-page`));
      if (targetPage !== currentPage) onPageChange(targetPage);
    });
  });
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
      lockedGridMinHeight =
