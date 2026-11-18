// =====================================================
// LOGIC GIAO DIỆN CHÍNH CHO FORSHI
// =====================================================

const CATEGORY_LABELS = {
  personal: "🎀 Cá nhân",
  teammates: "👯‍♀️ Đồng đội",
  achievements: "🏆 Thành tích",
  mvp: "⭐ MVP / FMVP",
  tournament: "🎮 Giải đấu"
};

let allPhotos = [];
let allEvents = [];
let allLives = [];
let currentSiteConfig = null;

const now = new Date();
let eventCalYear = now.getFullYear();
let eventCalMonth = now.getMonth();

let liveCalYear = now.getFullYear();
let liveCalMonth = now.getMonth();

// ==================== TIỆN ÍCH ====================
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTodayYMD() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function isPastDate(ymdString) {
  return ymdString < getTodayYMD();
}

function formatVietnameseDate(ymdString) {
  const [y, m, d] = ymdString.split("-");
  return `${d}/${m}/${y}`;
}

function buildMapEmbedSrc(mapEmbedUrl, locationName) {
  if (mapEmbedUrl && mapEmbedUrl.includes("google.com/maps/embed")) {
    return mapEmbedUrl;
  }
  const query = encodeURIComponent(locationName || "Việt Nam");
  return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

// ==================== LIGHTBOX ====================
function openLightbox(src, caption = "") {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  lb.classList.remove("hidden");
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightboxClose");

  closeBtn.addEventListener("click", () => lb.classList.add("hidden"));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb.classList.add("hidden");
  });
}

// ==================== THÀNH TÍCH ====================
function renderAchievements(list) {
  const container = document.getElementById("achievementsList");
  container.innerHTML = "";

  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "ach-card";

    const safeTournament = escapeHtml(item.tournament);
    const safePlacement = escapeHtml(item.placement);
    const safeYear = escapeHtml(item.year);
    const safeDesc = escapeHtml(item.description || "");
    const safeImg = escapeHtml(item.image_url || "");

    const imgHtml = item.image_url
      ? `<div class="ach-thumb"><img src="${safeImg}" alt="${safeTournament}" loading="lazy" /></div>`
      : "";

    card.innerHTML = `
      ${imgHtml}
      <div class="ach-body">
        <div class="ach-meta">
          <span class="ach-year">📅 ${safeYear}</span>
          <span class="ach-place">${safePlacement}</span>
        </div>
        <h3>${safeTournament}</h3>
        <p>${safeDesc}</p>
      </div>
    `;

    const imgEl = card.querySelector("img");
    if (imgEl) {
      imgEl.addEventListener("click", () =>
        openLightbox(item.image_url, `${item.tournament} — ${item.placement}`)
      );
    }

    container.appendChild(card);
  });
}

// ==================== THƯ VIỆN ẢNH ====================
function renderGallery(category = "all") {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";

  const filtered =
    category === "all" ? allPhotos : allPhotos.filter((p) => p.category === category);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);">Chưa có ảnh trong mục này.</p>`;
    return;
  }

  filtered.forEach((photo) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    const catLabel = CATEGORY_LABELS[photo.category] || escapeHtml(photo.category);

    card.innerHTML = `
      <img src="${escapeHtml(photo.image_url)}" alt="${escapeHtml(photo.title)}" loading="lazy" />
      <div class="photo-info">
        <span class="photo-cat">${catLabel}</span>
        <h4>${escapeHtml(photo.title)}</h4>
      </div>
    `;

    card.addEventListener("click", () => {
      openLightbox(photo.image_url, photo.caption || photo.title);
    });

    grid.appendChild(card);
  });
}

function initGalleryFilters() {
  const buttons = document.querySelectorAll("#galleryFilters .filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.category);
    });
  });
}

// ==================== LỊCH SÁNG ĐÈN DÙNG CHUNG ====================
function renderCalendar({ gridId, labelId, year, month, items, dateKey, litClass, onSelectDate }) {
  const grid = document.getElementById(gridId);
  const label = document.getElementById(labelId);

  label.textContent = `Tháng ${month + 1}, ${year}`;
  grid.innerHTML = "";

  const byDate = {};
  items.forEach((item) => {
    const key = item[dateKey];
    if (!byDate[key]) byDate[key] = [];
    byDate[key].push(item);
  });

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const offset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("div");
    empty.className = "cal-day empty";
    grid.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const mStr = String(month + 1).padStart(2, "0");
    const dStr = String(day).padStart(2, "0");
    const ymd = `${year}-${mStr}-${dStr}`;

    const cell = document.createElement("div");
    cell.className = "cal-day";
    cell.textContent = day;

    if (byDate[ymd]) {
      cell.classList.add(litClass);
      cell.title = `Có hoạt động ngày ${formatVietnameseDate(ymd)}`;
      cell.addEventListener("click", () => {
        grid.querySelectorAll(".cal-day.selected").forEach((el) => el.classList.remove("selected"));
        cell.classList.add("selected");
        onSelectDate(ymd, byDate[ymd]);
      });
    }

    grid.appendChild(cell);
  }
}

// ==================== CHI TIẾT SỰ KIỆN ====================
function showEventDetail(ymd, eventsOnDay) {
  const panel = document.getElementById("eventDetailPanel");

  panel.innerHTML = eventsOnDay
    .map((ev) => {
      const passed = isPastDate(ev.event_date);
      const mapSrc = buildMapEmbedSrc(ev.map_embed_url, ev.location_name);
      const safeTitle = escapeHtml(ev.title);
      const safeLocation = escapeHtml(ev.location_name);
      const safeTime = ev.event_time ? `(${escapeHtml(ev.event_time)})` : "";
      const safeDesc = escapeHtml(ev.description || "");

      let photoStripHtml = "";
      if (passed) {
        const photos = Array.isArray(ev.photo_urls) ? ev.photo_urls : [];
        if (photos.length > 0) {
          const imgs = photos
            .map(
              (url, idx) =>
                `<img src="${escapeHtml(url)}" alt="Ảnh sự kiện ${idx + 1}" data-full="${escapeHtml(url)}" data-cap="${safeTitle} (${idx + 1})" />`
            )
            .join("");
          photoStripHtml = `
            <div class="event-photos-section">
              <div class="event-photos-title">📸 Khoảnh khắc tại sự kiện (lướt ngang để xem thêm)</div>
              <div class="event-photo-strip">${imgs}</div>
            </div>
          `;
        } else {
          photoStripHtml = `
            <div class="event-photos-section">
              <div class="event-photos-title">📸 Ảnh kỷ niệm sự kiện đang được cập nhật...</div>
            </div>
          `;
        }
      }

      return `
        <div class="event-item-block">
          <span class="event-status-badge ${passed ? "past" : "upcoming"}">
            ${passed ? "🎀 Đã diễn ra" : "✨ Sắp diễn ra"}
          </span>
          <h3>${safeTitle}</h3>
          <ul class="detail-meta-list">
            <li><strong>📅 Ngày diễn ra:</strong> ${formatVietnameseDate(ev.event_date)} ${safeTime}</li>
            <li><strong>📍 Địa điểm:</strong> ${safeLocation}</li>
          </ul>
          <p>${safeDesc}</p>

          <div class="map-box">
            <iframe
              src="${escapeHtml(mapSrc)}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              title="Bản đồ địa điểm sự kiện">
            </iframe>
          </div>

          ${photoStripHtml}
        </div>
      `;
    })
    .join("");

  panel.querySelectorAll(".event-photo-strip img").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.dataset.full, img.dataset.cap));
  });
}

function updateEventCalendar() {
  renderCalendar({
    gridId: "eventCalendarGrid",
    labelId: "eventMonthLabel",
    year: eventCalYear,
    month: eventCalMonth,
    items: allEvents,
    dateKey: "event_date",
    litClass: "lit-event",
    onSelectDate: showEventDetail
  });
}

// ==================== TIKTOK LIVE (KHÔNG ẢNH) ====================
function renderLiveStatusCard(config) {
  const card = document.getElementById("liveStatusCard");
  const badgeText = document.getElementById("liveBadgeText");
  const titleEl = document.getElementById("liveCardTitle");
  const noteEl = document.getElementById("liveCardNote");
  const btnEl = document.getElementById("tiktokChannelBtn");

  btnEl.href = config.tiktok_url || "https://www.tiktok.com/";

  if (config.is_live) {
    card.classList.add("is-live");
    badgeText.textContent = "ĐANG LIVE TRÊN TIKTOK";
    titleEl.textContent = config.live_title || "Shizuka đang lên sóng trực tiếp!";
    noteEl.textContent = `Kênh ${config.tiktok_username || "@shizuka"} đang phát trực tiếp — vào cổ vũ Shi ngay nhé!`;
    btnEl.textContent = "Vào xem Live ngay ↗";
  } else {
    card.classList.remove("is-live");
    badgeText.textContent = "HIỆN ĐANG OFFLINE";
    titleEl.textContent = "Shi hiện chưa lên sóng trực tiếp";
    noteEl.textContent = config.live_note || "Ghé kênh TikTok để theo dõi lịch live mới nhất của Shi nhé!";
    btnEl.textContent = "Mở kênh TikTok của Shi ↗";
  }
}

function showLiveDetail(ymd, sessionsOnDay) {
  const panel = document.getElementById("liveDetailPanel");

  panel.innerHTML = sessionsOnDay
    .map(
      (s) => `
      <div class="live-session-item">
        <span class="event-status-badge past">🎥 Đã lên sóng</span>
        <h3>${escapeHtml(s.title)}</h3>
        <ul class="detail-meta-list">
          <li><strong>📅 Ngày Live:</strong> ${formatVietnameseDate(s.live_date)}</li>
          ${s.duration ? `<li><strong>⏱️ Thời lượng:</strong> ${escapeHtml(s.duration)}</li>` : ""}
        </ul>
        <p>${escapeHtml(s.note || "")}</p>
      </div>
    `
    )
    .join("");
}

function updateLiveCalendar() {
  renderCalendar({
    gridId: "liveCalendarGrid",
    labelId: "liveMonthLabel",
    year: liveCalYear,
    month: liveCalMonth,
    items: allLives,
    dateKey: "live_date",
    litClass: "lit-live",
    onSelectDate: showLiveDetail
  });
}

// ==================== KHỞI CHẠY ỨNG DỤNG ====================
async function initApp() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  if (window.IS_DEMO_MODE) {
    document.getElementById("demoBanner").classList.remove("hidden");
    const toggleBtn = document.getElementById("toggleDemoLiveBtn");
    toggleBtn.classList.remove("hidden");
    toggleBtn.addEventListener("click", () => {
      currentSiteConfig.is_live = !currentSiteConfig.is_live;
      renderLiveStatusCard(currentSiteConfig);
    });
  }

  initLightbox();
  initGalleryFilters();

  const [siteConfig, achievements, photos, events, lives] = await Promise.all([
    fetchSiteConfig(),
    fetchAchievements(),
    fetchPhotos(),
    fetchEvents(),
    fetchLiveSessions()
  ]);

  currentSiteConfig = siteConfig;
  allPhotos = photos;
  allEvents = events;
  allLives = lives;

  document.getElementById("statAchievements").textContent = achievements.length;
  document.getElementById("statPhotos").textContent = photos.length;
  document.getElementById("statEvents").textContent = events.length;
  document.getElementById("statLives").textContent = lives.length;

  renderAchievements(achievements);
  renderGallery("all");
  renderLiveStatusCard(currentSiteConfig);
  updateEventCalendar();
  updateLiveCalendar();

  document.getElementById("eventPrevMonth").addEventListener("click", () => {
    eventCalMonth--;
    if (eventCalMonth < 0) {
      eventCalMonth = 11;
      eventCalYear--;
    }
    updateEventCalendar();
  });

  document.getElementById("eventNextMonth").addEventListener("click", () => {
    eventCalMonth++;
    if (eventCalMonth > 11) {
      eventCalMonth = 0;
      eventCalYear++;
    }
    updateEventCalendar();
  });

  document.getElementById("livePrevMonth").addEventListener("click", () => {
    liveCalMonth--;
    if (liveCalMonth < 0) {
      liveCalMonth = 11;
      liveCalYear--;
    }
    updateLiveCalendar();
  });

  document.getElementById("liveNextMonth").addEventListener("click", () => {
    liveCalMonth++;
    if (liveCalMonth > 11) {
      liveCalMonth = 0;
      liveCalYear++;
    }
    updateLiveCalendar();
  });
}

document.addEventListener("DOMContentLoaded", initApp);
