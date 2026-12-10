/* =========================================================================
   DỮ LIỆU CHÍNH THỨC CỦA SGP SHIZUKA & KẾT NỐI SUPABASE TỰ ĐỘNG CHO SHIZUKA29702
   ========================================================================= */

// 1. Hồ sơ nhân vật & 4 chỉ số nổi bật của SGP Shizuka
const PROFILE_DATA = {
  brandName: "shizuka29702",
  ign: "SGP Shizuka",
  realName: "Phan Thị Ngọc Hương",
  nickname: "Shi",
  avatarUrl: "", // Dán link ảnh chân dung của Shi từ Supabase Storage vào đây
  subtitle: "Saigon Phantom Ladies (SGP) · Đường Giữa (Mid Lane / Pháp sư)",
  bio: "Tuyển thủ Đường Giữa chủ lực của Saigon Phantom Ladies, Streamer & Cosplayer xuất thân từ ĐH Thăng Long (TLU). Ghi dấu ấn từ tấm HCV Đông Nam Á (AUG 2022) đến cú đúp Vô địch & FMVP lịch sử tại Queens of Glory Spring 2026 với lối chơi Pháp sư bùng nổ.",
  tags: [
    "🎀 Shi · Nữ Vương FMVP",
    "🔥 Best Nata · Natalya, Raz",
    "👩‍🏫 Cô giáo Shizuka",
    "🎓 ĐH Thăng Long (TLU)",
    "✨ Streamer & Cosplayer",
    "🎂 Sinh nhật cuối tháng 7"
  ],
  highlights: [
    { label: "Bắt đầu thi đấu", value: "2021", icon: "🌱", sub: "CLB Esports ĐH Thăng Long" },
    { label: "Cột mốc lớn", value: "08", icon: "🏆", sub: "Quốc gia, Khu vực & Quốc tế" },
    { label: "FMVP Lịch sử", value: "3/3", icon: "👑", sub: "MVP cả 3 ván CK QOG Spring" },
    { label: "HCV Khu vực", value: "AUG", icon: "🥇", sub: "HCV đầu tiên LQMB Việt Nam" }
  ],
  teamsJourney: [
    { period: "2021–2022", short: "TLU", name: "ĐH Thăng Long (TLU)", tag: "TLU Shizuka" },
    { period: "08/2022", short: "ĐT VN", name: "ĐT Sinh viên Nữ VN", tag: "VIE Shizuka" },
    { period: "10/2024", short: "SKY", name: "SKY (Đội trưởng)", tag: "SKY Shizuka" },
    { period: "08/2025", short: "TDT", name: "The DareDevil Team", tag: "TDT Shizuka" },
    { period: "2026–nay", short: "SGP", name: "Saigon Phantom Ladies", tag: "SGP Shizuka", current: true }
  ]
};

// 2. Bảng vàng Thành tích — Đủ 8/8 cột mốc (2021 – 11/2026), giữ nguyên trải dài từ trên xuống
let ACHIEVEMENTS_DATA = [
  {
    id: "ach-8",
    year: "2026",
    dateLabel: "11/2026",
    placement: "Hạng 3 (Quý quân)",
    medal: "bronze",
    tier: "Chuyên nghiệp",
    tournament: "Queens of Glory Winter 2026 (Nữ Vương Đại Chiến Mùa Đông)",
    team: "Saigon Phantom Ladies (SGP)",
    awards: ["Tiền thưởng: 75.000.000 VNĐ"],
    highlight: false,
    description: "Đồng hành cùng Saigon Phantom Ladies tại VPS Arena (TP.HCM), lội ngược dòng thắng Five Dragon Princesses 3–2 ở Bán kết nhánh thua trước khi dừng bước trước GAM Esports (1–3) ngày 01/11/2026."
  },
  {
    id: "ach-7",
    year: "2026",
    dateLabel: "07/2026",
    placement: "Hạng 3 Quốc tế",
    medal: "bronze",
    tier: "Quốc tế",
    tournament: "APL 2026: Queens Showdown (Giải Nữ Quốc tế)",
    team: "Saigon Phantom Ladies (SGP)",
    awards: ["Tiền thưởng: $10,000 USD"],
    highlight: true,
    description: "Đại diện khu vực AOG (Việt Nam) tranh tài cùng các đội tuyển hàng đầu Thái Lan (RPL) và Đài Bắc Trung Hoa (GCS), đánh bại ANK Gaming 3–1 ở Playoffs và giành Hạng 3 Quốc tế."
  },
  {
    id: "ach-6",
    year: "2026",
    dateLabel: "05/2026",
    placement: "Vô địch (Hạng 1)",
    medal: "gold",
    tier: "Chuyên nghiệp",
    tournament: "Queens of Glory Spring 2026 (Nữ Vương Đại Chiến)",
    team: "Saigon Phantom Ladies (SGP)",
    awards: ["FMVP Chung kết (MVP 3/3 ván)", "Best Interview (Trả lời phỏng vấn thú vị nhất)"],
    highlight: true,
    description: "Cột mốc rực rỡ nhất sự nghiệp: cùng SGP hủy diệt One Star Esports 3–0 tại Nhà thi đấu đa năng tỉnh Quảng Ninh (10/05/2026) để nâng cúp Vô địch đầu tiên (250 triệu VNĐ), đồng thời ẵm cú đúp danh hiệu cá nhân FMVP (20 triệu VNĐ) & Best Interview (5 triệu VNĐ)."
  },
  {
    id: "ach-5",
    year: "2025",
    dateLabel: "08/2025",
    placement: "Á quân (Hạng 2)",
    medal: "silver",
    tier: "Chuyên nghiệp",
    tournament: "Vòng Tuyển Chọn SEA Games 33 – Nội dung Đồng đội Nữ",
    team: "The DareDevil Team (TDT)",
    awards: [],
    highlight: false,
    description: "Khoác áo The DareDevil Team (TDT Shizuka) ở vị trí Đường Giữa, thi đấu xuất sắc vượt qua vòng bảng (thắng FL 2–0, SGP Queens 2–0, TTG 2–0) và chỉ chịu thua sát nút 2–3 trước One Star Esports tại Chung kết (10/08/2025)."
  },
  {
    id: "ach-4",
    year: "2024",
    dateLabel: "10/2024",
    placement: "Á quân (Hạng 2)",
    medal: "silver",
    tier: "Chuyên nghiệp",
    tournament: "Liên Quân Mobile – Đại Chiến Maxcool 2024",
    team: "SKY (Đội trưởng)",
    awards: ["Đội trưởng · Thưởng 20.000.000 VNĐ"],
    highlight: false,
    description: "Dẫn dắt đội tuyển SKY với vai trò Đội trưởng, đứng đầu Bảng B và tiến thẳng vào Chung kết ngày 20/10/2024, xuất sắc giành ngôi Á quân chung cuộc."
  },
  {
    id: "ach-3",
    year: "2022",
    dateLabel: "08/2022",
    placement: "Huy chương Vàng (HCV)",
    medal: "gold",
    tier: "Quốc tế",
    tournament: "Đại hội Thể thao Sinh viên Đông Nam Á lần thứ 20 (AUG 2022)",
    team: "ĐT Sinh viên Nữ Việt Nam (VIE)",
    awards: ["HCV lịch sử đầu tiên của LQMB Việt Nam"],
    highlight: true,
    description: "Thi đấu dưới màu áo Đội tuyển Việt Nam (VIE Shizuka) tại Thái Lan và xuất sắc đánh bại chủ nhà Thái Lan để mang về tấm Huy chương Vàng khu vực đầu tiên cho Liên Quân Mobile Việt Nam."
  },
  {
    id: "ach-2",
    year: "2022",
    dateLabel: "06/2022",
    placement: "Vô địch (Hạng 1)",
    medal: "gold",
    tier: "Sinh viên",
    tournament: "Clash of Campus 2022 – Nội dung Đồng đội Nữ",
    team: "ĐH Thăng Long (TLU)",
    awards: ["Giành vé đại diện Việt Nam dự AUG 2022"],
    highlight: false,
    description: "Cùng đội tuyển nữ Đại học Thăng Long (Shizuka, MaiLK, Hino, CáCá...) lên ngôi Quán quân nội dung Đồng đội Nữ toàn quốc, chính thức bước ra đấu trường khu vực."
  },
  {
    id: "ach-1",
    year: "2022",
    dateLabel: "01/2022",
    placement: "Top 4 (Playoffs chung)",
    medal: "top4",
    tier: "Sinh viên",
    tournament: "Clash of Campus Winter 2021",
    team: "ĐH Thăng Long (TLU)",
    awards: [],
    highlight: false,
    description: "Thi đấu ở vị trí Đường Giữa trong màu áo Đại học Thăng Long (TLU) cùng đồng đội MaiLK tại giải sinh viên toàn quốc hạng mục chung, góp mặt tại Playoffs và cán đích ở Top 4."
  }
];

// 3. Lịch sử Thi đấu chi tiết (26 trận — Sắp xếp từ QUÁ KHỨ → HIỆN TẠI: trận đầu tiên đến trận cuối cùng)
const MATCH_HISTORY_DATA = [
  // --- 1. Vòng Tuyển Chọn SEA Games 33 (08/2025) ---
  {
    id: "m-sea-1",
    sortDate: "2025-08-09 13:30",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "09/08/2025",
    time: "13:30",
    stage: "Vòng bảng (BO2)",
    team: "TDT",
    opponent: "Team Flash (FL)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "MVP: LạcHQ x2",
    venue: "TP. Hồ Chí Minh",
    teammates: "TDT Shizuka, LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Khởi đầu mượt mà với chiến thắng 2–0 trước Team Flash."
  },
  {
    id: "m-sea-2",
    sortDate: "2025-08-09 16:30",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "09/08/2025",
    time: "16:30",
    stage: "Vòng bảng (BO2)",
    team: "TDT",
    opponent: "Saigon Phantom Queens (SGP)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: true,
    mvpBadge: "MVP (Shizuka)",
    venue: "TP. Hồ Chí Minh",
    teammates: "TDT Shizuka, LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Thắng trắng 2–0 với màn tỏa sáng của Shizuka và BounBoun."
  },
  {
    id: "m-sea-3",
    sortDate: "2025-08-09 19:30",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "09/08/2025",
    time: "19:30",
    stage: "Vòng bảng (BO2)",
    team: "TDT",
    opponent: "One Star Esports (1S)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "TDT Shizuka, LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Lượt trận vòng bảng ngày 1 trước One Star Esports."
  },
  {
    id: "m-sea-4",
    sortDate: "2025-08-10 15:00",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "10/08/2025",
    time: "15:00",
    stage: "Vòng bảng (BO2)",
    team: "TDT",
    opponent: "TT Gaming (TTG)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "TDT Shizuka, LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Chiến thắng 2–0 giúp TDT chốt suất vào Chung kết BO5."
  },
  {
    id: "m-sea-5",
    sortDate: "2025-08-10 19:00",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "10/08/2025",
    time: "19:00",
    stage: "Chung kết (BO5)",
    team: "TDT",
    opponent: "One Star Esports (1S)",
    score: "2 - 3",
    result: "loss",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "TDT Shizuka, LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne, DNP (HLV: PS Man)",
    note: "Trận Chung kết kịch tính kéo dài 5 ván, giành ngôi Á quân chung cuộc."
  },

  // --- 2. Queens of Glory Spring 2026 (04 – 05/2026) ---
  {
    id: "m-qogs-1",
    sortDate: "2026-04-29 12:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "29/04/2026",
    time: "12:00",
    stage: "Vòng bảng – Vòng 1 (BO3)",
    team: "SGP",
    opponent: "One Star Esports (1S)",
    score: "2 - 1",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "MVP: NgânButter x2",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, HHương, My",
    note: "Ra quân bùng nổ khi đánh bại kỳ phùng địch thủ One Star Esports 2–1."
  },
  {
    id: "m-qogs-2",
    sortDate: "2026-04-30 12:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "30/04/2026",
    time: "12:00",
    stage: "Vòng bảng – Vòng 2 (BO3)",
    team: "SGP",
    opponent: "Savage Divas (SVD)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "MVP: LạcHQ x2",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My (đánh thay HHương)",
    note: "Thắng nhanh 2–0 ở trận mở đầu Ngày 2 Vòng bảng."
  },
  {
    id: "m-qogs-3",
    sortDate: "2026-04-30 16:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "30/04/2026",
    time: "16:00",
    stage: "Vòng bảng – Vòng 3 (BO3)",
    team: "SGP",
    opponent: "ALG Queen (ALGQ)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "MVP: LạcHQ, Sen",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, HHương, My",
    note: "Toàn thắng 2–0 trong ngày thi đấu thứ hai."
  },
  {
    id: "m-qogs-4",
    sortDate: "2026-05-01 12:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "01/05/2026",
    time: "12:00",
    stage: "Vòng bảng – Vòng 4 (BO3)",
    team: "SGP",
    opponent: "Super Nova (SPN)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, HHương, My",
    note: "Chiến thắng thuyết phục 2–0 tại Vòng 4."
  },
  {
    id: "m-qogs-5",
    sortDate: "2026-05-01 20:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "01/05/2026",
    time: "~20:00",
    stage: "Vòng bảng – Vòng 5 (BO3)",
    team: "SGP",
    opponent: "Saigon Dino (SGD)",
    score: "Vòng bảng",
    result: "info",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, HHương, My",
    note: "Trận đấu khép lại Ngày 3 Vòng bảng."
  },
  {
    id: "m-qogs-6",
    sortDate: "2026-05-02 16:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "02/05/2026",
    time: "16:00",
    stage: "Playoffs 1 (BO5)",
    team: "SGP",
    opponent: "One Star Esports (1S)",
    score: "2 - 3",
    result: "loss",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, HHương, My",
    note: "Thất bại sát nút 2–3, xuống thi đấu trận Playoffs 3 trước khi phục thù 3–0 ở Chung kết."
  },
  {
    id: "m-qogs-7",
    sortDate: "2026-05-02 19:30",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "02/05/2026",
    time: "19:30",
    stage: "Playoffs 3 (BO5)",
    team: "SGP",
    opponent: "Savage Divas (SVD)",
    score: "Thắng (BO5)",
    result: "win",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, HHương, My",
    note: "Giành vé tiến thẳng vào trận Chung kết Quốc gia tại Quảng Ninh."
  },
  {
    id: "m-qogs-8",
    sortDate: "2026-05-10 18:00",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "10/05/2026",
    time: "Chung kết",
    stage: "Chung kết Quốc gia (BO5)",
    team: "SGP",
    opponent: "One Star Esports (1S)",
    score: "3 - 0",
    result: "win",
    isPlayoff: true,
    shizukaMvp: true,
    mvpBadge: "FMVP Chung kết (3/3 ván)",
    venue: "Nhà thi đấu đa năng tỉnh Quảng Ninh",
    teammates: "SGP Shizuka (Mid), HHương & My (Top), NgânButter (Rừng), LạcHQ (AD), Sen (SP)",
    note: "Hủy diệt One Star Esports 3–0 để đăng quang Vô địch Quốc gia! Shizuka giành MVP ở cả 3/3 ván đấu (FMVP) và giải Best Interview."
  },

  // --- 3. APL 2026: Queens Showdown (07/2026) ---
  {
    id: "m-apl-1",
    sortDate: "2026-07-01 12:00",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "01/07/2026",
    time: "12:00",
    stage: "Vòng bảng (BO3)",
    team: "SGP",
    opponent: "Team Mazz – MAZ (Thái Lan / RPL)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "POTM: LạcHQ",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Ra quân thuận lợi bằng chiến thắng 2–0 trước đại diện Thái Lan."
  },
  {
    id: "m-apl-2",
    sortDate: "2026-07-01 18:00",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "01/07/2026",
    time: "18:00",
    stage: "Vòng bảng (BO3)",
    team: "SGP",
    opponent: "Relove Deep Cross Gaming – DCG (GCS)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Đối đầu đại diện mạnh từ khu vực Đài Bắc Trung Hoa."
  },
  {
    id: "m-apl-3",
    sortDate: "2026-07-02 14:00",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "02/07/2026",
    time: "14:00",
    stage: "Vòng bảng (BO3)",
    team: "SGP",
    opponent: "ANK Gaming – ANK (Đài Bắc Trung Hoa / GCS)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Lượt trận vòng bảng ngày 2 gặp ANK Gaming."
  },
  {
    id: "m-apl-4",
    sortDate: "2026-07-03 12:00",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "03/07/2026",
    time: "12:00",
    stage: "Vòng bảng (BO3)",
    team: "SGP",
    opponent: "eArena – EA (Thái Lan / RPL)",
    score: "2 - 1",
    result: "win",
    isPlayoff: false,
    shizukaMvp: true,
    mvpBadge: "MVP Ván (Shizuka)",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Chiến thắng quan trọng trước đại diện Thái Lan (MVP ván: Shizuka, NgânButter)."
  },
  {
    id: "m-apl-5",
    sortDate: "2026-07-03 20:00",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "03/07/2026",
    time: "20:00",
    stage: "Vòng bảng (BO3)",
    team: "SGP",
    opponent: "One Star Esports – 1S (Việt Nam / AOG)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Nội chiến khu vực AOG tại lượt cuối vòng bảng."
  },
  {
    id: "m-apl-6",
    sortDate: "2026-07-11 16:00",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "11/07/2026",
    time: "16:00",
    stage: "Playoffs – Nhánh thua (BO5)",
    team: "SGP",
    opponent: "ANK Gaming – ANK (Đài Bắc Trung Hoa / GCS)",
    score: "3 - 1",
    result: "win",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Phục thù thuyết phục đại diện GCS 3–1 để bước vào Chung kết nhánh thua."
  },
  {
    id: "m-apl-7",
    sortDate: "2026-07-11 19:30",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "11/07/2026",
    time: "19:30",
    stage: "Playoffs – Chung kết nhánh thua (BO5)",
    team: "SGP",
    opponent: "One Star Esports – 1S (Việt Nam / AOG)",
    score: "2 - 3",
    result: "loss",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Sen, My, HHương",
    note: "Thua sát nút 2–3 sau 5 ván căng thẳng, cán đích ở vị trí Hạng 3 Quốc tế ($10,000 USD)."
  },

  // --- 4. Queens of Glory Winter 2026 (10 – 11/2026) ---
  {
    id: "m-qogw-1",
    sortDate: "2026-10-19 12:00",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "19/10/2026",
    time: "Khai màn",
    stage: "Vòng bảng B – Trận mở màn (BO3)",
    team: "SGP",
    opponent: "ALG Queen (ALGQ)",
    score: "Khai màn",
    result: "info",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Xuxie và đội hình SGP Ladies",
    note: "Trận mở màn Bảng B của đương kim vô địch Saigon Phantom Ladies."
  },
  {
    id: "m-qogw-2",
    sortDate: "2026-10-20 12:00",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "20–21/10/2026",
    time: "Vòng bảng",
    stage: "Vòng bảng B – Nhánh thắng / thua (BO5)",
    team: "SGP",
    opponent: "Five Dragon Princesses / BOOM Esports",
    score: "Vòng bảng",
    result: "info",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Xuxie và đội hình SGP Ladies",
    note: "Loạt trận thể thức GSL Loại kép tại Bảng B."
  },
  {
    id: "m-qogw-3",
    sortDate: "2026-10-22 19:00",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "22/10/2026",
    time: "19:00",
    stage: "Vòng bảng B – Trận quyết định (BO5)",
    team: "SGP",
    opponent: "ALG Queen (ALGQ)",
    score: "Thắng",
    result: "win",
    isPlayoff: false,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Xuxie và đội hình SGP Ladies",
    note: "Giành chiến thắng quyết định để chính thức tiến vào vòng Playoffs."
  },
  {
    id: "m-qogw-4",
    sortDate: "2026-10-30 16:00",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "30/10/2026",
    time: "16:00",
    stage: "Playoffs – Bán kết nhánh thắng (BO5)",
    team: "SGP",
    opponent: "One Star Esports (1S)",
    score: "1 - 3",
    result: "loss",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Xuxie và đội hình SGP Ladies",
    note: "Thất bại ở nhánh thắng, xuống thi đấu Bán kết nhánh thua."
  },
  {
    id: "m-qogw-5",
    sortDate: "2026-10-31 16:00",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "31/10/2026",
    time: "16:00",
    stage: "Playoffs – Bán kết nhánh thua (BO5)",
    team: "SGP",
    opponent: "Five Dragon Princesses (FDP)",
    score: "3 - 2",
    result: "win",
    isPlayoff: true,
    shizukaMvp: true,
    mvpBadge: "MVP Ván thắng (Shizuka)",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Xuxie và đội hình SGP Ladies",
    note: "Thắng lợi lội ngược dòng 3–2 đầy cảm xúc (MVP 3 ván thắng: NgânButter x2, Shizuka)."
  },
  {
    id: "m-qogw-6",
    sortDate: "2026-11-01 14:00",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "01/11/2026",
    time: "14:00",
    stage: "Playoffs – Chung kết nhánh thua (BO5)",
    team: "SGP",
    opponent: "GAM Esports (GAM)",
    score: "1 - 3",
    result: "loss",
    isPlayoff: true,
    shizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    teammates: "SGP Shizuka, NgânButter, LạcHQ, Xuxie và đội hình SGP Ladies",
    note: "Dừng chân ở Hạng 3 toàn giải (Quý quân — tiền thưởng 75.000.000 VNĐ)."
  }
];

// 4. Dữ liệu Thư viện ảnh (Sắp xếp từ MỚI NHẤT → QUÁ KHỨ)
let GALLERY_DATA = [
  {
    id: "img-5",
    sortDate: "2026-11-08",
    category: "Sự kiện Offline",
    title: "Check-in Liên Quân 10Fest tại Mỹ Đình",
    date: "08/11/2026",
    caption: "Góp mặt trong đại tiệc 10 năm Liên Quân Mobile tại SVĐ Quốc gia Mỹ Đình, Hà Nội.",
    imageUrl: "",
    theme: "blush",
    motif: "star"
  },
  {
    id: "img-8",
    sortDate: "2026-10-17",
    category: "Đồng đội",
    title: "Hậu trường Official Trailer SGP Ladies",
    date: "17/10/2026",
    caption: "Những khoảnh khắc siêu slay trong buổi quay hình trailer Queens of Glory 2026 cùng đồng đội.",
    imageUrl: "",
    theme: "peach",
    motif: "camera"
  },
  {
    id: "img-4",
    sortDate: "2026-10-11",
    category: "Sự kiện Offline",
    title: "Watch Party ĐTDV Đà Nẵng cùng SGP Ladies",
    date: "11/10/2026",
    caption: "Shizuka, NgânButter và My giao lưu cổ vũ Siêu Kinh Điển và khám phá Watch Party tại Đà Nẵng.",
    imageUrl: "",
    theme: "peach",
    motif: "team"
  },
  {
    id: "img-6",
    sortDate: "2026-07-28",
    category: "Cosplay & Đời thường",
    title: "Bộ ảnh Cosplay & sinh nhật cuối tháng 7",
    date: "07/2026",
    caption: "Phong cách biến hóa đa sắc màu của nữ streamer & cosplayer Shizuka.",
    imageUrl: "",
    theme: "blush",
    motif: "kitty"
  },
  {
    id: "img-9",
    sortDate: "2026-07-19",
    category: "Sự kiện Offline",
    title: "Đại Tiệc Kỷ Niệm 10 Năm tại Đà Nẵng",
    date: "19/07/2026",
    caption: "Khách mời đặc biệt giao lưu cùng dàn Caster và khách mời quốc tế tại Cung Thể thao Tiên Sơn.",
    imageUrl: "",
    theme: "lavender",
    motif: "heart"
  },
  {
    id: "img-3",
    sortDate: "2026-07-11",
    category: "Thi đấu & Nâng cúp",
    title: "Dấu ấn Hạng 3 Quốc tế — APL 2026",
    date: "11/07/2026",
    caption: "Cùng SGP Ladies đại diện khu vực AOG tranh tài tại APL 2026: Queens Showdown.",
    imageUrl: "",
    theme: "berry",
    motif: "stage"
  },
  {
    id: "img-1",
    sortDate: "2026-05-10-2",
    category: "Thi đấu & Nâng cúp",
    title: "SGP đăng quang Queens of Glory Spring 2026",
    date: "10/05/2026",
    caption: "Khoảnh khắc Shizuka cùng Saigon Phantom Ladies đội vương miện vô địch ngay trên sân khấu Quảng Ninh.",
    imageUrl: "",
    theme: "rose",
    motif: "trophy"
  },
  {
    id: "img-2",
    sortDate: "2026-05-10-1",
    category: "MVP / FMVP",
    title: "Nữ Vương FMVP Chung kết Quốc gia",
    date: "10/05/2026",
    caption: "FMVP đầu tiên trong lịch sử Nữ Vương Đại Chiến với thành tích MVP cả 3/3 ván đấu cùng giải Best Interview.",
    imageUrl: "",
    theme: "lavender",
    motif: "crown"
  },
  {
    id: "img-7",
    sortDate: "2022-08-01",
    category: "Thi đấu & Nâng cúp",
    title: "Tấm HCV lịch sử tại AUG 2022 Thái Lan",
    date: "08/2022",
    caption: "VIE Shizuka cùng ĐT Sinh viên Nữ Việt Nam mang về tấm HCV khu vực đầu tiên cho Liên Quân Việt Nam.",
    imageUrl: "",
    theme: "rose",
    motif: "trophy"
  }
];

// 5. Lịch Sự Kiện sáng đèn (Các mốc sự kiện & giải đấu thật năm 2026)
let EVENTS_DATA = {
  "2026-05-10": {
    title: "Chung kết Quốc gia Queens of Glory Spring 2026",
    dateText: "Chủ Nhật, 10/05/2026",
    venue: "Nhà thi đấu đa năng tỉnh Quảng Ninh",
    mapQuery: "Nha thi dau da nang tinh Quang Ninh, Ha Long, Vietnam",
    status: "past",
    description: "Saigon Phantom Ladies đánh bại One Star Esports 3–0 để đăng quang ngôi Vô địch đầu tiên. Shizuka xuất sắc giành cú đúp FMVP Chung kết (MVP 3/3 ván) & Best Interview.",
    photos: [
      { title: "SGP đội vương miện Vô địch", caption: "Khoảnh khắc đăng quang rực rỡ tại Quảng Ninh.", motif: "trophy", theme: "rose", imageUrl: "" },
      { title: "Nữ Vương FMVP Shizuka", caption: "MVP cả 3 ván đấu trận Chung kết Quốc gia.", motif: "crown", theme: "lavender", imageUrl: "" },
      { title: "Giải Best Interview", caption: "Màn phỏng vấn cực duyên dáng trên sân khấu lớn.", motif: "heart", theme: "blush", imageUrl: "" }
    ]
  },
  "2026-07-11": {
    title: "Playoffs APL 2026: Queens Showdown",
    dateText: "Thứ Bảy, 11/07/2026 · 16:00 - 22:00",
    venue: "TP. Hồ Chí Minh",
    mapQuery: "Ho Chi Minh City, Vietnam",
    status: "past",
    description: "Ngày thi đấu bùng nổ tại Playoffs Quốc tế: thắng ANK Gaming (GCS) 3–1 và chỉ chịu thua sát nút 2–3 trước One Star Esports, giành Hạng 3 Quốc tế ($10,000 USD).",
    photos: [
      { title: "Đánh bại ANK Gaming 3–1", caption: "SGP Ladies khẳng định bản lĩnh khu vực AOG.", motif: "stage", theme: "berry", imageUrl: "" },
      { title: "Hạng 3 Quốc tế APL 2026", caption: "Cột mốc quốc tế đáng tự hào cùng đồng đội.", motif: "star", theme: "peach", imageUrl: "" }
    ]
  },
  "2026-07-18": {
    title: "Đại Tiệc Kỷ Niệm 10 Năm Liên Quân Mobile (Ngày 1)",
    dateText: "Thứ Bảy, 18/07/2026",
    venue: "Cung Thể thao Tiên Sơn, Đà Nẵng",
    mapQuery: "Cung The thao Tien Son, Da Nang, Vietnam",
    status: "past",
    description: "SGP Shizuka góp mặt với vai trò khách mời đặc biệt trong khuôn khổ Chung kết Tổng APL 2026, giao lưu cùng Tùng Họa Mi, Huy Popper, MC Phương Thảo và dàn khách mời quốc tế.",
    photos: [
      { title: "Check-in Cung Thể thao Tiên Sơn", caption: "Không khí đại tiệc Liên Quân 10 năm tại Đà Nẵng.", motif: "camera", theme: "blush", imageUrl: "" },
      { title: "Giao lưu cùng khách mời quốc tế", caption: "Đồng hành cùng Frozenkiss, KSSA, JellyJane, Mumeow...", motif: "team", theme: "lavender", imageUrl: "" }
    ]
  },
  "2026-07-19": {
    title: "Đại Tiệc Kỷ Niệm 10 Năm & Chung kết Tổng APL 2026",
    dateText: "Chủ Nhật, 19/07/2026",
    venue: "Cung Thể thao Tiên Sơn, Đà Nẵng",
    mapQuery: "Cung The thao Tien Son, Da Nang, Vietnam",
    status: "past",
    description: "Ngày hội chính của Chung kết Tổng APL 2026 & Đại tiệc 10 năm Liên Quân Mobile cùng đông đảo người hâm mộ tại Đà Nẵng.",
    photos: [
      { title: "Sân khấu Chung kết Tổng APL", caption: "Khoảnh khắc đáng nhớ tại Cung Thể thao Tiên Sơn.", motif: "stage", theme: "rose", imageUrl: "" }
    ]
  },
  "2026-08-28": {
    title: "Talkshow 'Lộn xộn' cùng Ngân & Shi",
    dateText: "Thứ Sáu, 28/08/2026 · 19:30",
    venue: "Phát sóng trực tuyến — Nền tảng ON Live",
    mapQuery: "Ho Chi Minh City, Vietnam",
    status: "past",
    description: "Khách mời talkshow trực tuyến cùng SGP NgânButter và Nubeco trên nền tảng ON Live, giao lưu Q&A hài hước cùng fan.",
    photos: []
  },
  "2026-08-30": {
    title: "Showmatch 'Hỗn chiến phù hiệu' — ON Live",
    dateText: "Chủ Nhật, 30/08/2026 · 19:30",
    venue: "Phát sóng trực tuyến — Kênh ON Live Shizuka",
    mapQuery: "Ho Chi Minh City, Vietnam",
    status: "past",
    description: "Streamer sự kiện đặc biệt trên ON Live, thu hút hơn 116.395 lượt xem trực tiếp.",
    photos: []
  },
  "2026-10-11": {
    title: "Watch Party ĐTDV Mùa Đông 2026 – Đà Nẵng & Đấu cầu Tôm Con",
    dateText: "Chủ Nhật, 11/10/2026 · 19:30",
    venue: "Đà Nẵng (Đồng hành cùng realme)",
    mapQuery: "Da Nang, Vietnam",
    status: "past",
    description: "Khách mời đại diện SGP Ladies (Shizuka, NgânButter, My) cổ vũ trận Siêu Kinh Điển SGP vs FPT x Flash và quay video khám phá Watch Party Đà Nẵng.",
    photos: [
      { title: "Bộ ba SGP Ladies tại Đà Nẵng", caption: "Shizuka, NgânButter và My tiếp lửa tại Watch Party.", motif: "team", theme: "peach", imageUrl: "" },
      { title: "Giao lưu Đấu cầu Tôm Con", caption: "Không khí cổ vũ cực cháy cùng cộng đồng Đà Nẵng.", motif: "heart", theme: "blush", imageUrl: "" }
    ]
  },
  "2026-10-31": {
    title: "Bán kết nhánh thua Queens of Glory Winter 2026",
    dateText: "Thứ Bảy, 31/10/2026 · 16:00",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    mapQuery: "VPS Arena, Ho Chi Minh City, Vietnam",
    status: "past",
    description: "SGP Ladies lội ngược dòng đầy bản lĩnh 3–2 trước Five Dragon Princesses (FDP) với màn tỏa sáng MVP của Shizuka và NgânButter.",
    photos: [
      { title: "Ngược dòng 3–2 trước FDP", caption: "Shizuka tỏa sáng giành MVP ván đấu quyết định.", motif: "star", theme: "rose", imageUrl: "" }
    ]
  },
  "2026-11-01": {
    title: "Chung kết nhánh thua Queens of Glory Winter 2026",
    dateText: "Chủ Nhật, 01/11/2026 · 14:00",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    mapQuery: "VPS Arena, Ho Chi Minh City, Vietnam",
    status: "past",
    description: "Khép lại mùa giải Queens of Glory Winter 2026 với danh hiệu Hạng 3 (Quý quân) toàn giải cùng giải thưởng 75.000.000 VNĐ.",
    photos: [
      { title: "Quý quân QOG Winter 2026", caption: "Cảm ơn hành trình nỗ lực hết mình của SGP Ladies.", motif: "trophy", theme: "lavender", imageUrl: "" }
    ]
  },
  "2026-11-07": {
    title: "Liên Quân 10Fest – Thập Niên Gắn Kết (Ngày 1)",
    dateText: "Thứ Bảy, 07/11/2026",
    venue: "SVĐ Quốc gia Mỹ Đình, Nam Từ Liêm, Hà Nội",
    mapQuery: "San van dong Quoc gia My Dinh, Ha Noi, Vietnam",
    status: "past",
    description: "Tham dự chuỗi sự kiện lớn nhất lịch sử 10 năm Liên Quân Mobile, giao lưu và check-in cùng cộng đồng người hâm mộ tại Mỹ Đình.",
    photos: [
      { title: "Check-in 10Fest Mỹ Đình", caption: "Không gian rực rỡ kỷ niệm 10 năm Liên Quân Mobile.", motif: "camera", theme: "blush", imageUrl: "" },
      { title: "Giao lưu cùng fan Hà Nội", caption: "Khoảnh khắc chụp hình ấm áp cùng cộng đồng.", motif: "heart", theme: "rose", imageUrl: "" }
    ]
  },
  "2026-11-08": {
    title: "Liên Quân 10Fest & Chung kết ĐTDV Mùa Đông 2026",
    dateText: "Chủ Nhật, 08/11/2026",
    venue: "SVĐ Quốc gia Mỹ Đình, Nam Từ Liêm, Hà Nội",
    mapQuery: "San van dong Quoc gia My Dinh, Ha Noi, Vietnam",
    status: "past",
    description: "Ngày hội Đại nhạc hội & Chung kết ĐTDV Mùa Đông 2026 trong chuỗi sự kiện 10Fest Thập Niên Gắn Kết.",
    photos: [
      { title: "Đại nhạc hội 10Fest", caption: "Khép lại hai ngày lễ hội đáng nhớ tại Mỹ Đình.", motif: "stage", theme: "berry", imageUrl: "" }
    ]
  }
};

// 6. Kho 15 Sự kiện Offline, Trailer & Job hợp tác (Sắp xếp từ MỚI NHẤT → QUÁ KHỨ)
const MEDIA_EVENTS_DATA = [
  {
    id: "me-1",
    sortDate: "2026-11-15",
    category: "Offline & Watch Party",
    year: "2026",
    date: "Tháng 11/2026",
    title: "AOV Creator Ceremony 2026 (Lễ Vinh Danh Nhà Sáng Tạo)",
    role: "Tham dự dạ tiệc tri ân & vinh danh Creator/KOL do Garena tổ chức nhân dịp Liên Quân 10 tuổi.",
    location: "Tiệc nội bộ Garena",
    theme: "rose",
    motif: "crown",
    imageUrl: ""
  },
  {
    id: "me-2",
    sortDate: "2026-11-08",
    category: "Offline & Watch Party",
    year: "2026",
    date: "07 – 08/11/2026",
    title: "Liên Quân 10Fest – Thập Niên Gắn Kết",
    role: "Giao lưu, check-in cùng cộng đồng và dàn tuyển thủ tại Đại nhạc hội & Chung kết ĐTDV Mùa Đông 2026.",
    location: "SVĐ Quốc gia Mỹ Đình, Hà Nội",
    theme: "berry",
    motif: "stage",
    imageUrl: ""
  },
  {
    id: "me-3",
    sortDate: "2026-10-17",
    category: "Trailer & Media",
    year: "2026",
    date: "17/10/2026",
    title: "Official Trailer – Queens of Glory Winter 2026 (Slay Party: Squad Up!)",
    role: "Quay hình trailer mùa Đông 2026 trong màu áo đương kim vô địch Saigon Phantom Ladies.",
    location: "YouTube Liên Quân Mobile eSports",
    theme: "lavender",
    motif: "camera",
    imageUrl: ""
  },
  {
    id: "me-4",
    sortDate: "2026-10-11",
    category: "Offline & Watch Party",
    year: "2026",
    date: "11/10/2026 (19:30)",
    title: "Watch Party ĐTDV Mùa Đông 2026 – Đà Nẵng & Đấu cầu Tôm Con",
    role: "Khách mời đại diện SGP Ladies (Shizuka, NgânButter, My) cổ vũ Siêu Kinh Điển SGP vs FPT x Flash (đồng hành cùng realme).",
    location: "Đà Nẵng",
    theme: "peach",
    motif: "team",
    imageUrl: ""
  },
  {
    id: "me-5",
    sortDate: "2026-08-30",
    category: "Gameshow & Talkshow",
    year: "2026",
    date: "30/08/2026 (19:30)",
    title: "Showmatch 'Hỗn chiến phù hiệu' — ON Live",
    role: "Streamer sự kiện trên nền tảng ON Live (phiên phát sóng thu hút hơn 116.395 lượt xem).",
    location: "Nền tảng ON Live",
    theme: "blush",
    motif: "star",
    imageUrl: ""
  },
  {
    id: "me-6",
    sortDate: "2026-08-28",
    category: "Gameshow & Talkshow",
    year: "2026",
    date: "28/08/2026 (19:30)",
    title: "Talkshow 'Lộn xộn' cùng Ngân & Shi",
    role: "Khách mời talkshow trực tuyến cùng SGP NgânButter và Nubeco, giao lưu Q&A trực tiếp với fan.",
    location: "Nền tảng ON Live",
    theme: "rose",
    motif: "heart",
    imageUrl: ""
  },
  {
    id: "me-7",
    sortDate: "2026-08-10",
    category: "Chiến dịch/Job",
    year: "2026",
    date: "10 – 30/08/2026",
    title: "Sự kiện cộng đồng 'Truy Dấu Creator – Bounty Hunter'",
    role: "Nằm trong dàn Creator Siêu Sao Liên Quân bị truy dấu (cùng Silas, Văn Lại Gaming, Nguyễn Bé Cỏ...), livestream 5v5 săn thưởng TGG 999.",
    location: "Garena Liên Quân Mobile",
    theme: "berry",
    motif: "stage",
    imageUrl: ""
  },
  {
    id: "me-8",
    sortDate: "2026-07-19",
    category: "Offline & Watch Party",
    year: "2026",
    date: "18 – 19/07/2026",
    title: "Đại Tiệc Kỷ Niệm 10 Năm Liên Quân Mobile (APL 2026)",
    role: "Khách mời đặc biệt (SGP Shizuka), giao lưu cùng Tùng Họa Mi, Huy Popper, MC Phương Thảo và dàn khách mời quốc tế (Frozenkiss, KSSA, JellyJane, Mumeow...).",
    location: "Cung Thể thao Tiên Sơn, Đà Nẵng",
    theme: "lavender",
    motif: "bow",
    imageUrl: ""
  },
  {
    id: "me-9",
    sortDate: "2026-07-01",
    category: "Trailer & Media",
    year: "2026",
    date: "01/07/2026",
    title: "Official Trailer – APL 2026: Queens Showdown",
    role: "Góp mặt trong trailer 'Đi Tìm Nữ Vương Quốc Tế Đầu Tiên' giới thiệu đại diện khu vực AOG tranh tài quốc tế.",
    location: "YouTube Liên Quân Mobile eSports",
    theme: "peach",
    motif: "camera",
    imageUrl: ""
  },
  {
    id: "me-10",
    sortDate: "2026-05-12",
    category: "Trailer & Media",
    year: "2026",
    date: "05/2026",
    title: "Series 'Góc nhìn tuyển thủ' (#5 & #6) – Queens of Glory 2026",
    role: "Nhân vật chính của Tập #5 (06/05 — Trận Playoffs thắng SD) và Tập #6 (Nữ Vương FMVP hủy diệt 1S).",
    location: "YouTube Liên Quân Mobile eSports",
    theme: "rose",
    motif: "trophy",
    imageUrl: ""
  },
  {
    id: "me-11",
    sortDate: "2026-04-27",
    category: "Trailer & Media",
    year: "2026",
    date: "27/04/2026",
    title: "Official Trailer & Hậu trường – Queens of Glory Spring 2026",
    role: "Quay hình Official Trailer 'Claim The 1st Herstory' khai màn giải nữ chuyên nghiệp đầu tiên tại VN & clip hậu trường 'Trailer siêu slay'.",
    location: "YouTube Liên Quân Mobile eSports",
    theme: "blush",
    motif: "camera",
    imageUrl: ""
  },
  {
    id: "me-12",
    sortDate: "2025-01-30",
    category: "Gameshow & Talkshow",
    year: "2025",
    date: "30/01/2025",
    title: "Gameshow 'Siêu Sao Liên Quân – Xuân Ất Tỵ 2025'",
    role: "Khách mời quay hình gameshow Tết cùng dàn tuyển thủ, BLV & KOL (Lai Bâng, Huy Popper, Tùng Họa Mi, Maris, BirdLB, SGP Fish, Dirak Jungle...).",
    location: "Garena Liên Quân Mobile",
    theme: "peach",
    motif: "star",
    imageUrl: ""
  },
  {
    id: "me-13",
    sortDate: "2024-10-20",
    category: "Chiến dịch/Job",
    year: "2024",
    date: "10/2024 (CK: 18 & 20/10)",
    title: "Chiến dịch Kotex × Liên Quân Mobile – 'Đại Chiến Maxcool'",
    role: "1 trong 12 nữ Content Creator đồng hành chiến dịch nhãn hàng Kotex, giữ vai trò Đội trưởng đội SKY & tham gia chuỗi Showmatch 20/10.",
    location: "Kotex × Garena",
    theme: "rose",
    motif: "bow",
    imageUrl: ""
  },
  {
    id: "me-14",
    sortDate: "2024-02-15",
    category: "Gameshow & Talkshow",
    year: "2024",
    date: "09 – 15/02/2024",
    title: "Gameshow 'Siêu Sao Liên Quân – Xuân Giáp Thìn 2024'",
    role: "Khách mời quay hình chuỗi 3 tập gameshow Tết (Tập 1: Showmatch Luyện Ngục, Tập 2: Thủy Thần Thịnh Nộ, Tập 3).",
    location: "Garena Liên Quân Mobile",
    theme: "lavender",
    motif: "heart",
    imageUrl: ""
  },
  {
    id: "me-15",
    sortDate: "2022-08-30",
    category: "Trailer & Media",
    year: "2022",
    date: "Sau 08/2022",
    title: "Series hướng dẫn tướng – 'Cô giáo Shizuka'",
    role: "Quay video hướng dẫn kỹ năng pháp sư đường giữa (Raz) trên kênh chính thức với danh hiệu nhà vô địch AUG 2022.",
    location: "YouTube Garena Liên Quân Mobile",
    theme: "blush",
    motif: "kitty",
    imageUrl: ""
  }
];

// 7. Thông tin kênh TikTok cố định của Shizuka
let TIKTOK_PROFILE_DATA = {
  handle: "@shizukamoctinh",
  displayName: "Shizuka (Shi) 🎀",
  tiktokUrl: "https://www.tiktok.com/@shizukamoctinh",
  followers: "128.5K",
  likes: "2.4M",
  usualSchedule: "21:00 - 01:00 (Thường xuyên lên sóng buổi tối)",
  liveTitleDemo: "Leo rank buổi tối & tâm sự cùng mọi người nè 🎀✨",
  liveViewersDemo: "Đang phát trực tiếp",
  liveGameDemo: "Liên Quân Mobile · Đường Giữa",
  lastStreamNote: "Lần live gần nhất: 19/11/2026 · 3 tiếng 44 phút"
};

// 8. Dữ liệu Lịch sử Live mặc định (tự đồng bộ đầy đủ từ bảng live_sessions trên Supabase)
let LIVE_HISTORY_DATA = {
  "2026-11-18": {
    dateText: "18/11/2026",
    timeRange: "TikTok Live",
    duration: "2 tiếng 25 phút",
    title: "Live không mặt",
    topic: "Giao lưu & Chơi game",
    note: "Khung giờ: 9:12 CH - 11:37 CH · 321.4K lượt thích"
  },
  "2026-11-19": {
    dateText: "19/11/2026",
    timeRange: "TikTok Live",
    duration: "3 tiếng 44 phút",
    title: "Live không mặt",
    topic: "Giao lưu & Chơi game",
    note: "Khung giờ: 9:34 CH - 1:18 SA · 520.1K lượt thích"
  }
};

// ==================== HÀM ĐỒNG BỘ DỮ LIỆU TỪ SUPABASE ====================
const SUPABASE_CATEGORY_MAP = {
  personal: "Cosplay & Đời thường",
  teammates: "Đồng đội",
  achievements: "Thi đấu & Nâng cúp",
  mvp: "MVP / FMVP",
  tournament: "Thi đấu & Nâng cúp",
  offline: "Sự kiện Offline",
  "Cá nhân": "Cosplay & Đời thường",
  "Cosplay & Đời thường": "Cosplay & Đời thường",
  "Đồng đội": "Đồng đội",
  "Thành tích": "Thi đấu & Nâng cúp",
  "Thi đấu & Nâng cúp": "Thi đấu & Nâng cúp",
  "MVP / FMVP": "MVP / FMVP",
  "Giải đấu": "Thi đấu & Nâng cúp",
  "Sự kiện Offline": "Sự kiện Offline"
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
  if (!window.shizuka29702DB) return;

  try {
    const [cfgRes, achRes, photoRes, evRes, liveRes] = await Promise.all([
      window.shizuka29702DB.from("site_config").select("*").eq("id", 1).maybeSingle(),
      window.shizuka29702DB.from("achievements").select("*").order("sort_order", { ascending: true }).order("year", { ascending: false }),
      window.shizuka29702DB.from("photos").select("*").order("created_at", { ascending: false }),
      window.shizuka29702DB.from("events").select("*").order("event_date", { ascending: true }),
      window.shizuka29702DB.from("live_sessions").select("*").order("live_date", { ascending: false })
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
        window.INITIAL_LIVE_STATE = cfg.is_live;
      }
    }

    // 2. Đồng bộ bảng achievements
    if (achRes.data && achRes.data.length > 0) {
      ACHIEVEMENTS_DATA = achRes.data.map((row, idx) => ({
        id: `ach-db-${row.id || idx}`,
        year: String(row.year || "2026"),
        dateLabel: String(row.year || "2026"),
        placement: row.placement || "Thành tích",
        medal: row.badge_type === "trophy" ? "gold" : (row.badge_type === "silver" ? "silver" : "bronze"),
        tier: "Chuyên nghiệp",
        tournament: row.tournament || "Giải đấu",
        team: "Saigon Phantom Ladies (SGP)",
        awards: row.badge_type && row.badge_type !== "team" ? [row.badge_type.toUpperCase()] : [],
        highlight: row.badge_type === "trophy" || row.badge_type === "mvp" || idx < 2,
        description: row.description || ""
      }));
    }

    // 3. Đồng bộ bảng photos (tự giữ khóa ngày để luôn xếp mới nhất -> quá khứ)
    if (photoRes.data && photoRes.data.length > 0) {
      const themes = ["blush", "peach", "rose", "lavender", "berry"];
      const motifs = ["trophy", "crown", "stage", "team", "star", "kitty", "camera", "heart", "bow"];
      GALLERY_DATA = photoRes.data.map((row, idx) => ({
        id: `img-db-${row.id || idx}`,
        sortDate: row.created_at ? row.created_at.slice(0, 19) : "2026-01-01",
        category: SUPABASE_CATEGORY_MAP[row.category] || "Cosplay & Đời thường",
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
        const latestKey = sortedDates[sortedDates.length - 1];
        const latestSession = mappedLives[latestKey];
        const durationText = latestSession.duration ? ` · ${latestSession.duration}` : "";
        TIKTOK_PROFILE_DATA.lastStreamNote = `Lần live gần nhất: ${latestSession.dateText}${durationText}`;
      }
    }
  } catch (err) {
    console.warn("Đang sử dụng bộ dữ liệu mặc định của shizuka29702:", err);
  }
}
