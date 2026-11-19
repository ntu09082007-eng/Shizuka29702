/* =========================================================================
   DỮ LIỆU CỐ ĐỊNH MẶC ĐỊNH & KẾT NỐI SUPABASE TỰ ĐỘNG CHO FORSHI
   ========================================================================= */

// 1. Thông tin Hồ sơ & Con số nổi bật của Shizuka (Shi)
const PROFILE_DATA = {
  brandName: "forshi",
  playerName: "Shizuka",
  nickname: "Shi",
  avatarUrl: "", // Dán link ảnh đại diện thật của Shi vào đây nếu muốn thay hình minh họa mèo nơ
  bio: "Tuyển thủ Esports & Streamer đầy nhiệt huyết với nụ cười rạng rỡ và tình yêu bất tận dành cho sắc hồng dịu dàng cùng Hello Kitty. Đây là góc lưu trữ mọi thành tích, bức ảnh đẹp, lịch sự kiện và khoảnh khắc lên sóng đáng nhớ của Shi.",
  tags: ["🎀 Team Tone Hồng", "🎮 Tuyển thủ Esports", "✨ TikTok Streamer", "🐱 Fan cứng Hello Kitty"],
  highlights: [
    { label: "Bắt đầu thi đấu", value: "2022", icon: "🌱", sub: "Khởi đầu hành trình" },
    { label: "Giải đấu tham gia", value: "14+", icon: "🏟️", sub: "Chuyên nghiệp & cộng đồng" },
    { label: "Danh hiệu MVP/FMVP", value: "05", icon: "👑", sub: "Tỏa sáng cá nhân" },
    { label: "Thành tích cao nhất", value: "Top 1", icon: "🏆", sub: "Vô địch cùng đồng đội" }
  ]
};

// 2. Dữ liệu Thành tích mặc định
let ACHIEVEMENTS_DATA = [
  {
    id: "ach-1",
    year: "2026",
    dateLabel: "Tháng 09/2026",
    placement: "Á Quân (Hạng 2)",
    tournament: "Giải Vô Địch Mùa Thu — Autumn Championship 2026",
    team: "Cùng đồng đội",
    award: "FMVP Vòng Playoffs",
    highlight: true,
    description: "Shi cùng cả team thi đấu bùng nổ xuyên suốt nhánh thắng, giữ vững phong độ cực ổn định và mang về ngôi Á quân đầy cảm xúc cùng danh hiệu cá nhân ấn tượng."
  },
  {
    id: "ach-2",
    year: "2025",
    dateLabel: "Tháng 11/2025",
    placement: "Vô Địch (Hạng 1)",
    tournament: "Pink Ribbon Invitational Cup 2025",
    team: "Đội hình chính thức",
    award: "MVP Trận Chung Kết (FMVP)",
    highlight: true,
    description: "Chiếc cúp vô địch ngọt ngào nhất trong hành trình thi đấu! Shi có pha xử lý quyết định ở ván đấu cuối cùng giúp toàn đội bước lên bục cao nhất."
  },
  {
    id: "ach-3",
    year: "2025",
    dateLabel: "Tháng 05/2025",
    placement: "Hạng 3 Chung Cuộc",
    tournament: "Spring Masters League 2025",
    team: "Cùng đồng đội",
    award: "MVP Tuần 4 & Tuần 6",
    highlight: false,
    description: "Lần đầu chạm tay vào Top 3 một giải đấu quy mô lớn, để lại nhiều khoảnh khắc phối hợp ăn ý cùng cả đội."
  },
  {
    id: "ach-4",
    year: "2024",
    dateLabel: "Tháng 08/2024",
    placement: "Top 4 Toàn Quốc",
    tournament: "Summer Challenger Series 2024",
    team: "Đội hình bán chuyên",
    award: "Tuyển thủ ấn tượng nhất",
    highlight: false,
    description: "Cột mốc đánh dấu bước ngoặt lớn khi Shi và đồng đội vượt qua hàng chục đội tuyển để góp mặt ở vòng bán kết."
  },
  {
    id: "ach-5",
    year: "2022",
    dateLabel: "Tháng 06/2022",
    placement: "Hạng 1 Giải Cộng Đồng",
    tournament: "Rookie Spark Cup 2022",
    team: "Team khởi đầu",
    award: "MVP Giải Đấu",
    highlight: false,
    description: "Giải đấu đầu tiên đánh dấu ngày Shizuka bước chân vào con đường thi đấu chuyên nghiệp và được đông đảo người hâm mộ biết đến."
  }
];

// 3. Dữ liệu Thư viện ảnh mặc định
let GALLERY_DATA = [
  {
    id: "img-1",
    category: "Cá nhân",
    title: "Shi góc nghiêng tone hồng pastel",
    date: "10/2026",
    caption: "Khoảnh khắc đời thường siêu dễ thương với phụ kiện nơ hồng yêu thích của Shizuka.",
    imageUrl: "",
    theme: "blush",
    motif: "bow"
  },
  {
    id: "img-2",
    category: "Đồng đội",
    title: "Cùng cả team ăn mừng sau trận thắng",
    date: "09/2026",
    caption: "Nụ cười rạng rỡ của Shi và các thành viên sau khi giành vé vào chung kết.",
    imageUrl: "",
    theme: "peach",
    motif: "team"
  },
  {
    id: "img-3",
    category: "Thành tích",
    title: "Nâng cúp Vô Địch Pink Ribbon Cup",
    date: "11/2025",
    caption: "Khoảnh khắc đáng tự hào khi cả đội nâng cao chiếc cúp vô địch giữa cơn mưa pháo giấy hồng.",
    imageUrl: "",
    theme: "rose",
    motif: "trophy"
  },
  {
    id: "img-4",
    category: "MVP / FMVP",
    title: "Bảng vinh danh FMVP Chung Kết",
    date: "11/2025",
    caption: "Tấm ảnh kỷ niệm cùng danh hiệu FMVP với chỉ số đóng góp cực kỳ ấn tượng.",
    imageUrl: "",
    theme: "lavender",
    motif: "crown"
  },
  {
    id: "img-5",
    category: "Giải đấu",
    title: "Tập trung cao độ trên sân khấu LAN",
    date: "09/2026",
    caption: "Ánh đèn sân khấu và sự quyết tâm của Shi trong ván đấu sinh tử.",
    imageUrl: "",
    theme: "berry",
    motif: "stage"
  },
  {
    id: "img-6",
    category: "MVP / FMVP",
    title: "MVP Tuần 6 — Spring Masters",
    date: "05/2025",
    caption: "Chuỗi trận bất bại và danh hiệu MVP tuần hoàn toàn xứng đáng.",
    imageUrl: "",
    theme: "blush",
    motif: "star"
  },
  {
    id: "img-7",
    category: "Đồng đội",
    title: "Hậu trường chụp ảnh Media Day",
    date: "08/2026",
    caption: "Những giây phút vui vẻ thoải mái cùng đồng đội trước thềm giải mùa thu.",
    imageUrl: "",
    theme: "peach",
    motif: "camera"
  },
  {
    id: "img-8",
    category: "Cá nhân",
    title: "Check-in cùng gấu bông Hello Kitty",
    date: "10/2026",
    caption: "Góc bàn stream ngập tràn sắc hồng và người bạn Hello Kitty thân thiết.",
    imageUrl: "",
    theme: "rose",
    motif: "kitty"
  },
  {
    id: "img-9",
    category: "Giải đấu",
    title: "Giao lưu ký tặng fan sau trận đấu",
    date: "09/2026",
    caption: "Shi luôn dành thời gian chụp ảnh và trò chuyện ấm áp cùng các bạn ủng hộ mình.",
    imageUrl: "",
    theme: "lavender",
    motif: "heart"
  }
];

// 4. Dữ liệu Lịch Sự Kiện mặc định
let EVENTS_DATA = {
  "2026-10-18": {
    title: "Mini Offline Giao Lưu Cùng Team",
    dateText: "Chủ Nhật, 18/10/2026 · 14:00 - 17:30",
    venue: "Vạn Hạnh Mall, Quận 10, TP. Hồ Chí Minh",
    mapQuery: "Van Hanh Mall, Ho Chi Minh City, Vietnam",
    status: "past",
    description: "Buổi gặp mặt ấm cúng đầu mùa thu cùng Shizuka, mini game tặng quà Hello Kitty và chụp ảnh lưu niệm.",
    photos: [
      { title: "Check-in backdrop hồng", caption: "Khu vực chụp hình siêu xinh tại sảnh sự kiện.", motif: "kitty", theme: "blush", imageUrl: "" },
      { title: "Giao lưu Q&A cùng Shi", caption: "Shi chia sẻ về kế hoạch giải đấu sắp tới.", motif: "heart", theme: "rose", imageUrl: "" },
      { title: "Chụp ảnh tập thể", caption: "Khoảnh khắc đáng nhớ cùng mọi người tham gia.", motif: "team", theme: "peach", imageUrl: "" }
    ]
  },
  "2026-11-05": {
    title: "Fan Meeting 'Sweet Ribbon Day' cùng Shizuka",
    dateText: "Thứ Năm, 05/11/2026 · 15:00 - 18:30",
    venue: "Nhà Văn Hóa Thanh Niên, Số 4 Phạm Ngọc Thạch, Quận 1, TP. HCM",
    mapQuery: "Nha Van Hoa Thanh Nien, Pham Ngoc Thach, Quan 1, Ho Chi Minh City",
    status: "past",
    description: "Buổi Fan Meeting ngập tràn sắc hồng với phần ký tặng photocard, thi đấu giao hữu vui nhộn và tặng quà lưu niệm cho người hâm mộ.",
    photos: [
      { title: "Shi bước ra sân khấu", caption: "Nụ cười rạng rỡ chào mọi người trong trang phục hồng pastel.", motif: "bow", theme: "blush", imageUrl: "" },
      { title: "Ký tặng photocard", caption: "Góc ký tặng cực kỳ thân thiện và dễ thương.", motif: "heart", theme: "rose", imageUrl: "" },
      { title: "Trận Showmatch vui nhộn", caption: "Shi lập team cùng các bạn fan ngay tại sân khấu.", motif: "stage", theme: "lavender", imageUrl: "" },
      { title: "Bàn trưng bày quà tặng", caption: "Rất nhiều gấu bông Hello Kitty và thư tay gửi tặng Shi.", motif: "kitty", theme: "peach", imageUrl: "" },
      { title: "Ảnh kỷ niệm cuối buổi", caption: "Cảm ơn mọi người đã tạo nên một buổi chiều tuyệt vời!", motif: "team", theme: "blush", imageUrl: "" }
    ]
  },
  "2026-11-12": {
    title: "Showmatch Giao Hữu Esports Mùa Đông",
    dateText: "Thứ Năm, 12/11/2026 · 18:00 - 21:00",
    venue: "Nhà Thi Đấu Nguyễn Du, 116 Nguyễn Du, Quận 1, TP. HCM",
    mapQuery: "Nha Thi Dau Nguyen Du, Quan 1, Ho Chi Minh City",
    status: "past",
    description: "Trận đấu giao hữu quy tụ các tuyển thủ khách mời, nơi Shi có màn trình diễn cực cháy và giành danh hiệu MVP trận đấu.",
    photos: [
      { title: "Khởi động trước trận", caption: "Kiểm tra gear và sẵn sàng bước vào ván đấu.", motif: "stage", theme: "berry", imageUrl: "" },
      { title: "Khoảnh khắc nhận MVP", caption: "Tỏa sáng rực rỡ với bảng chỉ số ấn tượng.", motif: "crown", theme: "rose", imageUrl: "" },
      { title: "Ăn mừng cùng đồng đội", caption: "Niềm vui chiến thắng ngay trên sân khấu lớn.", motif: "trophy", theme: "peach", imageUrl: "" },
      { title: "Chụp ảnh cùng fan ở cửa ra", caption: "Luôn nán lại vẫy tay cảm ơn mọi người.", motif: "camera", theme: "blush", imageUrl: "" }
    ]
  },
  "2026-11-22": {
    title: "Giải Đấu Giao Lưu Cộng Đồng — Winter Cup Qualifier",
    dateText: "Chủ Nhật, 22/11/2026 · 13:30 - 19:00",
    venue: "Vikings Esports Arena, Quận 10, TP. Hồ Chí Minh",
    mapQuery: "Quan 10, Ho Chi Minh City, Vietnam",
    status: "upcoming",
    description: "Vòng loại trực tiếp tại sân đấu LAN. Hãy đến cổ vũ trực tiếp hoặc theo dõi livestream để tiếp lửa cho Shizuka cùng cả đội nhé!",
    photos: []
  },
  "2026-11-29": {
    title: "Lễ Trao Giải & Gala Esports Cuối Năm 2026",
    dateText: "Chủ Nhật, 29/11/2026 · 17:30 - 21:30",
    venue: "Trung Tâm Hội Nghị GEM Center, 8 Nguyễn Bỉnh Khiêm, Quận 1, TP. HCM",
    mapQuery: "GEM Center, 8 Nguyen Binh Khiem, Quan 1, Ho Chi Minh City",
    status: "upcoming",
    description: "Sự kiện thảm đỏ và vinh danh các tuyển thủ, streamer nổi bật trong năm 2026. Cùng chờ đón diện mạo xinh đẹp của Shi nhé!",
    photos: []
  },
  "2026-12-12": {
    title: "Buổi Offline Sinh Nhật & Tiệc Hồng Cuối Năm",
    dateText: "Thứ Bảy, 12/12/2026 · 15:00 - 19:00",
    venue: "Landmark 81, Bình Thạnh, TP. Hồ Chí Minh",
    mapQuery: "Landmark 81, Binh Thanh, Ho Chi Minh City",
    status: "upcoming",
    description: "Sự kiện đặc biệt khép lại năm 2026 thật nhiều kỷ niệm ấm áp cùng Shizuka.",
    photos: []
  }
};

// 5. Thông tin kênh TikTok cố định của Shizuka
let TIKTOK_PROFILE_DATA = {
  handle: "@shizukamoctinh",
  displayName: "Shizuka (Shi) 🎀",
  tiktokUrl: "https://www.tiktok.com/@shizukamoctinh",
  followers: "128.5K",
  likes: "2.4M",
  usualSchedule: "20:00 - 23:00 (Thứ 3, 5, 7 & CN)",
  liveTitleDemo: "Leo rank buổi tối & tâm sự cùng mọi người nè 🎀✨",
  liveViewersDemo: "Đang phát trực tiếp",
  liveGameDemo: "Đấu hạng cùng team",
  lastStreamNote: "Lần live gần nhất: 18/11/2026 · 2 tiếng 25 phút"
};

// 6. Dữ liệu Lịch sử Live trên TikTok mặc định
let LIVE_HISTORY_DATA = {
  "2026-10-25": {
    dateText: "Chủ Nhật, 25/10/2026",
    timeRange: "20:15 - 23:00",
    duration: "2 tiếng 45 phút",
    title: "Chơi custom giải trí cuối tuần cùng viewer",
    topic: "Giao lưu & Mini game",
    note: "Buổi live siêu vui, Shi vừa chơi game vừa hát vài câu ngẫu hứng tặng mọi người."
  },
  "2026-11-02": {
    dateText: "Thứ Hai, 02/11/2026",
    timeRange: "20:00 - 22:30",
    duration: "2 tiếng 30 phút",
    title: "Đấu tập khởi động tuần mới cùng đồng đội",
    topic: "Luyện tập đội hình",
    note: "Chuỗi thắng 5 trận liên tiếp siêu mượt, không khí phòng live cực kỳ náo nhiệt."
  },
  "2026-11-06": {
    dateText: "Thứ Sáu, 06/11/2026",
    timeRange: "21:00 - 23:40",
    duration: "2 tiếng 40 phút",
    title: "Unbox quà Fan Meeting & đọc thư tay 🎀",
    topic: "Trò chuyện (Just Chatting)",
    note: "Shi khoe bộ sưu tập Hello Kitty mới nhận từ fan và gửi lời cảm ơn đến tất cả mọi người."
  },
  "2026-11-10": {
    dateText: "Thứ Ba, 10/11/2026",
    timeRange: "20:10 - 22:55",
    duration: "2 tiếng 45 phút",
    title: "Leo rank đêm — Mục tiêu lên hạng mới",
    topic: "Leo rank đơn/đôi",
    note: "Hoàn thành mục tiêu chuỗi thắng và hẹn mọi người ở buổi Showmatch ngày 12/11."
  },
  "2026-11-14": {
    dateText: "Thứ Bảy, 14/11/2026",
    timeRange: "19:45 - 23:15",
    duration: "3 tiếng 30 phút",
    title: "Tâm sự sau Showmatch & chơi game cùng fan",
    topic: "Custom Viewer & Q&A",
    note: "Buổi live dài nhất đầu tháng 11, kể hậu trường cực hài hước cùng đồng đội."
  },
  "2026-11-17": {
    dateText: "Thứ Ba, 17/11/2026",
    timeRange: "20:05 - 22:50",
    duration: "2 tiếng 45 phút",
    title: "Luyện tay chuẩn bị cho giải đấu ngày 22/11 ✨",
    topic: "Đấu hạng & Phân tích",
    note: "Shi bật nhạc chill dịu nhẹ và tập trung luyện tướng tủ chuẩn bị cho vòng loại LAN."
  }
};

// ==================== HÀM ĐỒNG BỘ DỮ LIỆU TỪ SUPABASE ====================
const SUPABASE_CATEGORY_MAP = {
  personal: "Cá nhân",
  teammates: "Đồng đội",
  achievements: "Thành tích",
  mvp: "MVP / FMVP",
  tournament: "Giải đấu",
  "Cá nhân": "Cá nhân",
  "Đồng đội": "Đồng đội",
  "Thành tích": "Thành tích",
  "MVP / FMVP": "MVP / FMVP",
  "Giải đấu": "Giải đấu"
};

function formatVNDate(ymd) {
  if (!ymd || !ymd.includes("-")) return ymd || "";
  const [y, m, d] = ymd.split("-");
  return `${d}/${m}/${y}`;
}

function getTodayYMD() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

async function syncFromSupabaseIfAvailable() {
  if (!window.forshiDB) return;

  try {
    const [cfgRes, achRes, photoRes, evRes, liveRes] = await Promise.all([
      window.forshiDB.from("site_config").select("*").eq("id", 1).maybeSingle(),
      window.forshiDB.from("achievements").select("*").order("sort_order", { ascending: true }).order("year", { ascending: false }),
      window.forshiDB.from("photos").select("*").order("created_at", { ascending: false }),
      window.forshiDB.from("events").select("*").order("event_date", { ascending: true }),
      window.forshiDB.from("live_sessions").select("*").order("live_date", { ascending: false })
    ]);

    // 1. Đồng bộ trạng thái is_live (TRUE / FALSE) và thông tin TikTok từ bảng site_config
    if (cfgRes.data) {
      const cfg = cfgRes.data;
      if (cfg.tiktok_username && cfg.tiktok_username !== "@shizuka") {
        TIKTOK_PROFILE_DATA.handle = cfg.tiktok_username;
      }
      if (cfg.tiktok_url && cfg.tiktok_url !== "https://www.tiktok.com/") {
        TIKTOK_PROFILE_DATA.tiktokUrl = cfg.tiktok_url;
      }
      if (cfg.live_title) {
        TIKTOK_PROFILE_DATA.liveTitleDemo = cfg.live_title;
      }
      if (typeof cfg.is_live === "boolean") {
        window.INITIAL_LIVE_STATE = cfg.is_live; // Nhận chuẩn cả TRUE và FALSE
      }
    }

    // 2. Đồng bộ bảng achievements
    if (achRes.data && achRes.data.length > 0) {
      ACHIEVEMENTS_DATA = achRes.data.map((row, idx) => ({
        id: `ach-db-${row.id || idx}`,
        year: String(row.year || "2026"),
        dateLabel: `Năm ${row.year || "2026"}`,
        placement: row.placement || "Thành tích",
        tournament: row.tournament || "Giải đấu",
        team: "Cùng đồng đội",
        award: row.badge_type && row.badge_type !== "team" ? row.badge_type.toUpperCase() : "",
        highlight: row.badge_type === "trophy" || row.badge_type === "mvp" || idx < 2,
        description: row.description || ""
      }));
    }

    // 3. Đồng bộ bảng photos
    if (photoRes.data && photoRes.data.length > 0) {
      const themes = ["blush", "peach", "rose", "lavender", "berry"];
      const motifs = ["bow", "team", "trophy", "crown", "stage", "star", "camera", "kitty", "heart"];
      GALLERY_DATA = photoRes.data.map((row, idx) => ({
        id: `img-db-${row.id || idx}`,
        category: SUPABASE_CATEGORY_MAP[row.category] || "Cá nhân",
        title: row.title || "Khoảnh khắc của Shi",
        date: row.created_at ? formatVNDate(row.created_at.slice(0, 10)) : "2026",
        caption: row.caption || row.title || "",
        imageUrl: row.image_url || "",
        theme: themes[idx % themes.length],
        motif: motifs[idx % motifs.length]
      }));
    }

    // 4. Đồng bộ bảng events
    if (evRes.data && evRes.data.length > 0) {
      const today = getTodayYMD();
      const mappedEvents = {};
      evRes.data.forEach((row) => {
        const dateKey = row.event_date;
        if (!dateKey) return;
        const isPast = dateKey < today;
        const rawPhotos = Array.isArray(row.photo_urls) ? row.photo_urls : [];
        mappedEvents[dateKey] = {
          title: row.title || "Sự kiện của Shi",
          dateText: `${formatVNDate(dateKey)}${row.event_time ? " · " + row.event_time : ""}`,
          venue: row.location_name || "TP. Hồ Chí Minh",
          mapQuery: row.location_name || "Ho Chi Minh City, Vietnam",
          mapEmbedUrl: row.map_embed_url || "",
          status: isPast ? "past" : "upcoming",
          description: row.description || "",
          photos: rawPhotos.map((p, i) =>
            typeof p === "string"
              ? { title: `Ảnh sự kiện #${i + 1}`, caption: row.title, imageUrl: p, motif: "camera", theme: "blush" }
              : p
          )
        };
      });
      if (Object.keys(mappedEvents).length > 0) {
        EVENTS_DATA = mappedEvents;
      }
    }

    // 5. Đồng bộ bảng live_sessions & tự động cập nhật "Lần live gần nhất"
    if (liveRes.data && liveRes.data.length > 0) {
      const mappedLives = {};
      liveRes.data.forEach((row) => {
        const dateKey = row.live_date;
        if (!dateKey) return;
        mappedLives[dateKey] = {
          dateText: formatVNDate(dateKey),
          timeRange: "TikTok Live",
          duration: row.duration || "2 tiếng+",
          title: row.title || "Buổi Live của Shizuka",
          topic: "Giao lưu & Chơi game",
          note: row.note || ""
        };
      });

      const sortedDates = Object.keys(mappedLives).sort();
      if (sortedDates.length > 0) {
        LIVE_HISTORY_DATA = mappedLives;

        // Lấy tự động buổi live mới nhất để hiển thị ở khung Offline
        const latestKey = sortedDates[sortedDates.length - 1];
        const latestSession = mappedLives[latestKey];
        const durationText = latestSession.duration ? ` · ${latestSession.duration}` : "";
        TIKTOK_PROFILE_DATA.lastStreamNote = `Lần live gần nhất: ${latestSession.dateText}${durationText}`;
      }
    }
  } catch (err) {
    console.warn("Đang sử dụng bộ dữ liệu mặc định của forshi:", err);
  }
}
