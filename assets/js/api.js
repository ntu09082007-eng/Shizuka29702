// =====================================================
// HÀM LẤY DỮ LIỆU TỪ SUPABASE + DỮ LIỆU MẪU DỰ PHÒNG
// =====================================================

function getRelativeDate(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const DEMO_DATA = {
  siteConfig: {
    tiktok_username: "@shizuka",
    tiktok_url: "https://www.tiktok.com/",
    is_live: false,
    live_title: "Giao lưu cùng mọi người & leo rank buổi tối 🎀",
    live_note: "Bấm nút bên cạnh để mở thẳng kênh TikTok của Shi nhé!"
  },

  achievements: [
    {
      year: "2026",
      tournament: "Queens of Glory Winter 2026",
      placement: "Top 1 / Vô Địch",
      description: "Cùng cả đội bứt phá mạnh mẽ qua các vòng đấu và để lại nhiều pha xử lý ấn tượng.",
      image_url: "https://placehold.co/600x360/ffd6e7/c2185b?text=Thanh+Tich+2026"
    },
    {
      year: "2025",
      tournament: "Giải Đấu Giao Hữu Nữ Toàn Quốc",
      placement: "MVP Chung Kết",
      description: "Danh hiệu MVP nổi bật với phong độ ổn định xuyên suốt loạt trận quyết định.",
      image_url: "https://placehold.co/600x360/ffe3ef/c2185b?text=MVP+Award"
    },
    {
      year: "2024",
      tournament: "Cột Mốc Đầu Tiên",
      placement: "Top 3 Chung Cuộc",
      description: "Bước ngoặt đáng nhớ trên hành trình thi đấu chuyên nghiệp cùng các đồng đội.",
      image_url: "https://placehold.co/600x360/ffd6e7/c2185b?text=First+Milestone"
    }
  ],

  photos: [
    {
      category: "personal",
      title: "Shizuka đời thường 🎀",
      caption: "Góc ảnh dễ thương tone hồng dịu mắt của Shi.",
      image_url: "https://placehold.co/600x450/ffd6e7/c2185b?text=Anh+Ca+Nhan+Shi"
    },
    {
      category: "teammates",
      title: "Cùng các đồng đội",
      caption: "Khoảnh khắc vui vẻ của cả team sau giờ tập luyện.",
      image_url: "https://placehold.co/600x450/ffe3ef/c2185b?text=Anh+Dong+Doi"
    },
    {
      category: "achievements",
      title: "Giây phút nâng cúp",
      caption: "Thành quả xứng đáng cho sự nỗ lực không ngừng nghỉ.",
      image_url: "https://placehold.co/600x450/ffc8df/c2185b?text=Anh+Thanh+Tich"
    },
    {
      category: "mvp",
      title: "Khoảnh khắc MVP / FMVP",
      caption: "Tỏa sáng đúng lúc trong ván đấu quyết định.",
      image_url: "https://placehold.co/600x450/ffd6e7/c2185b?text=MVP+%2F+FMVP"
    },
    {
      category: "tournament",
      title: "Trên sân khấu giải đấu",
      caption: "Tập trung tối đa trước giờ bước vào trận chiến.",
      image_url: "https://placehold.co/600x450/ffe3ef/c2185b?text=Anh+Giai+Dau"
    }
  ],

  events: [
    {
      id: 1,
      title: "Offline Giao Lưu Fan & Chụp Ảnh Kỷ Niệm",
      event_date: getRelativeDate(-5), // Đã diễn ra -> có khung lướt ảnh ngang
      event_time: "14:00 - 17:30",
      location_name: "Nhà Thi Đấu Quân Khu 7, TP. Hồ Chí Minh",
      map_embed_url: "",
      description: "Buổi gặp mặt siêu ấm áp của Shi cùng mọi người. Đã diễn ra thành công tốt đẹp!",
      photo_urls: [
        "https://placehold.co/400x260/ffd6e7/c2185b?text=Event+Photo+1",
        "https://placehold.co/400x260/ffe3ef/c2185b?text=Event+Photo+2",
        "https://placehold.co/400x260/ffc8df/c2185b?text=Event+Photo+3",
        "https://placehold.co/400x260/ffd6e7/c2185b?text=Event+Photo+4"
      ]
    },
    {
      id: 2,
      title: "Ngày Thi Đấu Chung Kết Giải Đấu",
      event_date: getRelativeDate(4), // Sắp diễn ra -> chỉ hiện thông tin + bản đồ
      event_time: "18:00 - 21:00",
      location_name: "Cung Thể Thao Tiên Sơn, Đà Nẵng",
      map_embed_url: "",
      description: "Cổ vũ hết mình cho Shi và toàn đội trong trận đấu sắp tới nhé!",
      photo_urls: []
    }
  ],

  liveSessions: [
    {
      id: 1,
      live_date: getRelativeDate(-3),
      title: "Live trò chuyện tối & chơi custom cùng fan",
      duration: "2 tiếng 15 phút",
      note: "Buổi live siêu vui, Shi đọc bình luận và giao lưu rất nhiệt tình."
    },
    {
      id: 2,
      live_date: getRelativeDate(-1),
      title: "Leo rank đêm nhẹ nhàng trước ngày thi đấu",
      duration: "1 tiếng 45 phút",
      note: "Chuỗi thắng ấn tượng cùng tâm trạng cực kỳ thoải mái."
    }
  ]
};

async function fetchSiteConfig() {
  if (!window.forshiDB) return DEMO_DATA.siteConfig;
  const { data, error } = await window.forshiDB
    .from("site_config")
    .select("*")
    .eq("id", 1)
    .single();
  if (error || !data) return DEMO_DATA.siteConfig;
  return data;
}

async function fetchAchievements() {
  if (!window.forshiDB) return DEMO_DATA.achievements;
  const { data, error } = await window.forshiDB
    .from("achievements")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("year", { ascending: false });
  if (error || !data || data.length === 0) return DEMO_DATA.achievements;
  return data;
}

async function fetchPhotos() {
  if (!window.forshiDB) return DEMO_DATA.photos;
  const { data, error } = await window.forshiDB
    .from("photos")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data || data.length === 0) return DEMO_DATA.photos;
  return data;
}

async function fetchEvents() {
  if (!window.forshiDB) return DEMO_DATA.events;
  const { data, error } = await window.forshiDB
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });
  if (error || !data || data.length === 0) return DEMO_DATA.events;
  return data;
}

async function fetchLiveSessions() {
  if (!window.forshiDB) return DEMO_DATA.liveSessions;
  const { data, error } = await window.forshiDB
    .from("live_sessions")
    .select("*")
    .order("live_date", { ascending: false });
  if (error || !data || data.length === 0) return DEMO_DATA.liveSessions;
  return data;
}
