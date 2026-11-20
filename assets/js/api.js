/* =========================================================================
   DỮ LIỆU CHÍNH THỨC CỦA SHIZUKA (SGP SHIZUKA) & ĐỒNG BỘ SUPABASE CHO FORSHI
   ========================================================================= */

// 1. Hồ sơ & Dải hành trình đội tuyển của Shizuka
const PROFILE_DATA = {
  brandName: "forshi",
  playerName: "SGP Shizuka",
  realName: "Phan Thị Ngọc Hương",
  nickname: "Shi",
  avatarUrl: "", // Dán link ảnh chân dung thật từ Supabase Storage vào đây
  bio: "Tuyển thủ Đường Giữa (Mid Lane) chuyên nghiệp của Saigon Phantom Ladies, Streamer & Cosplayer nổi tiếng với biệt danh 'Best Nata' và 'Cô giáo Shizuka'. Từ tấm HCV Đông Nam Á lịch sử (AUG 2022) đến cú đúp Vô địch & FMVP đầu tiên của Nữ Vương Đại Chiến 2026.",
  tags: [
    "🔮 Mid Lane / Pháp sư",
    "🔥 Tướng tủ: Natalya · Raz",
    "👑 Nữ Vương FMVP",
    "🎓 Cô giáo Shizuka",
    "🎀 Streamer & Cosplayer"
  ],
  highlights: [
    { label: "Khởi đầu thi đấu", value: "2021", icon: "🌱", sub: "ĐH Thăng Long (TLU)" },
    { label: "Vô địch & HCV", value: "03", icon: "🏆", sub: "COC · AUG · QOG" },
    { label: "Danh hiệu cá nhân", value: "FMVP", icon: "👑", sub: "MVP 3/3 ván CK & Best Interview" },
    { label: "Đấu trường lớn", value: "Top 3", icon: "🌏", sub: "APL Queens & QOG Winter" }
  ],
  teams: [
    { period: "2021–2022", name: "ĐH Thăng Long", tag: "TLU Shizuka", current: false },
    { period: "08/2022", name: "ĐT Sinh viên VN", tag: "VIE Shizuka", current: false },
    { period: "10/2024", name: "SKY (Đội trưởng)", tag: "SKY Shizuka", current: false },
    { period: "08/2025", name: "The DareDevil Team", tag: "TDT Shizuka", current: false },
    { period: "2026–nay", name: "Saigon Phantom Ladies", tag: "SGP Shizuka", current: true }
  ]
};

// 2. Bảng vàng Thành tích (Đầy đủ 8/8 cột mốc 2021 – 11/2026, hiển thị 100%)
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
    awards: [],
    prize: "75.000.000 VNĐ",
    description: "Vượt qua Five Dragon Princesses 3–2 ở Bán kết nhánh thua trước khi dừng bước trước GAM Esports (1–3) tại Chung kết nhánh thua ngày 01/11/2026."
  },
  {
    id: "ach-7",
    year: "2026",
    dateLabel: "07/2026",
    placement: "Hạng 3 Quốc tế",
    medal: "bronze",
    tier: "Quốc tế",
    tournament: "APL 2026: Queens Showdown",
    team: "Saigon Phantom Ladies (SGP)",
    awards: [],
    prize: "$10,000 USD",
    description: "Đại diện khu vực AOG (Việt Nam) tranh tài tại giải nữ quốc tế cùng các đội tuyển hàng đầu Thái Lan (RPL) và Đài Bắc Trung Hoa (GCS), giành Hạng 3 chung cuộc."
  },
  {
    id: "ach-6",
    year: "2026",
    dateLabel: "05/2026",
    placement: "Vô địch (Hạng 1)",
    medal: "gold",
    tier: "Chuyên nghiệp",
    tournament: "Queens of Glory Spring 2026 (Nữ Vương Đại Chiến Mùa Xuân)",
    team: "Saigon Phantom Ladies (SGP)",
    awards: ["FMVP Chung kết (3/3 ván)", "Best Interview"],
    prize: "250.000.000 VNĐ",
    description: "Cột mốc rực rỡ nhất sự nghiệp: cùng SGP Ladies hủy diệt One Star Esports 3–0 tại Nhà thi đấu đa năng tỉnh Quảng Ninh (10/05/2026). Cá nhân trở thành FMVP đầu tiên lịch sử giải (20 triệu VNĐ) & giải Trả lời phỏng vấn thú vị nhất (5 triệu VNĐ)."
  },
  {
    id: "ach-5",
    year: "2025",
    dateLabel: "08/2025",
    placement: "Á quân (Hạng 2)",
    medal: "silver",
    tier: "Chuyên nghiệp",
    tournament: "Vòng Tuyển Chọn SEA Games 33 – Đồng đội Nữ",
    team: "The DareDevil Team (TDT)",
    awards: [],
    prize: "",
    description: "Khoác áo TDT Shizuka ở vị trí Đường Giữa, thi đấu xuất sắc vượt qua vòng bảng và chỉ chịu thua sát nút 2–3 trước One Star Esports tại trận Chung kết ngày 10/08/2025 ở TP.HCM."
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
    awards: ["Đội trưởng SKY"],
    prize: "20.000.000 VNĐ",
    description: "Dẫn dắt đội tuyển SKY với vai trò Đội trưởng, đứng đầu Bảng B và tiến thẳng vào Chung kết ngày 20/10/2024, giành ngôi Á quân chung cuộc."
  },
  {
    id: "ach-3",
    year: "2022",
    dateLabel: "08/2022",
    placement: "Huy chương Vàng (HCV)",
    medal: "gold",
    tier: "Quốc tế",
    tournament: "Đại hội Thể thao Sinh viên Đông Nam Á lần thứ 20 (AUG 2022)",
    team: "ĐT Sinh viên Nữ Việt Nam",
    awards: ["HCV Lịch sử Khu vực"],
    prize: "",
    description: "Thi đấu dưới màu áo Đội tuyển Việt Nam (VIE Shizuka) tại Thái Lan và xuất sắc vượt qua chủ nhà Thái Lan để mang về tấm HCV đầu tiên của Liên Quân Mobile Việt Nam tại đại hội thể thao khu vực."
  },
  {
    id: "ach-2",
    year: "2022",
    dateLabel: "06/2022",
    placement: "Vô địch (Hạng 1)",
    medal: "gold",
    tier: "Sinh viên",
    tournament: "Clash of Campus 2022 – Nội dung Nữ",
    team: "ĐH Thăng Long (TLU)",
    awards: [],
    prize: "",
    description: "Cùng đội tuyển nữ Đại học Thăng Long (Shizuka, MaiLK, Hino, CáCá...) lên ngôi Quán quân nội dung Đồng đội Nữ toàn quốc, giành suất đại diện sinh viên Việt Nam dự AUG 2022."
  },
  {
    id: "ach-1",
    year: "2022",
    dateLabel: "01/2022",
    placement: "Top 4 (Playoffs)",
    medal: "bronze",
    tier: "Sinh viên",
    tournament: "Clash of Campus Winter 2021",
    team: "ĐH Thăng Long (TLU)",
    awards: [],
    prize: "",
    description: "Thi đấu ở vị trí Đường Giữa trong màu áo Đại học Thăng Long (TLU) cùng đồng đội MaiLK tại giải đấu sinh viên toàn quốc hạng mục chung, tiến tới vòng Playoffs và cán đích Top 4."
  }
];

// 3. Lịch sử Thi đấu chi tiết (25 trận: 08/2025 – 11/2026) cho bộ lọc 2 tầng & Accordion
const MATCH_HISTORY_DATA = [
  // ---- QOG Winter 2026 ----
  {
    id: "m-qogw-6",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "01/11/2026",
    time: "14:00",
    round: "Chung kết nhánh thua (BO5)",
    teamTag: "SGP",
    opponent: "GAM Esports (GAM)",
    score: "1 - 3",
    result: "loss",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Xuxie & đội hình SGP Ladies",
    note: "Dừng chân ở Hạng 3 toàn giải (Quý quân · 75.000.000 VNĐ).",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Winter+2026+SGP+vs+GAM"
  },
  {
    id: "m-qogw-5",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "31/10/2026",
    time: "16:00",
    round: "Bán kết nhánh thua (BO5)",
    teamTag: "SGP",
    opponent: "Five Dragon Princesses (FDP)",
    score: "3 - 2",
    result: "win",
    isPlayoff: true,
    isShizukaMvp: true,
    mvpBadge: "MVP ván thắng",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Xuxie & đội hình SGP Ladies",
    note: "Thắng lợi lội ngược dòng 3–2 đầy cảm xúc (MVP 3 ván thắng: NgânButter x2, Shizuka).",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Winter+2026+SGP+vs+FDP"
  },
  {
    id: "m-qogw-4",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "30/10/2026",
    time: "16:00",
    round: "Bán kết nhánh thắng (BO5)",
    teamTag: "SGP",
    opponent: "One Star Esports (1S)",
    score: "1 - 3",
    result: "loss",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Xuxie & đội hình SGP Ladies",
    note: "Thua trận mở màn Playoffs, xuống đánh nhánh thua.",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Winter+2026+SGP+vs+1S"
  },
  {
    id: "m-qogw-3",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "22/10/2026",
    time: "19:00",
    round: "Vòng bảng B – Trận quyết định (BO5)",
    teamTag: "SGP",
    opponent: "ALG Queen (ALGQ)",
    score: "Thắng",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Xuxie & đội hình SGP Ladies",
    note: "Giành chiến thắng quyết định tại Bảng B, chính thức đoạt vé vào vòng Playoffs.",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Winter+2026+SGP+vs+ALGQ"
  },
  {
    id: "m-qogw-2",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "20–21/10/2026",
    time: "Vòng bảng",
    round: "Vòng bảng B – Nhánh thắng/thua (BO5)",
    teamTag: "SGP",
    opponent: "FDP / BOOM Esports",
    score: "Bảng B",
    result: "neutral",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Xuxie & đội hình SGP Ladies",
    note: "Loạt trận nhánh đấu GSL Loại kép tại Bảng B.",
    vodUrl: ""
  },
  {
    id: "m-qogw-1",
    tournamentKey: "QOG Winter 2026",
    tournamentName: "Queens of Glory Winter 2026",
    date: "19/10/2026",
    time: "Khai màn",
    round: "Vòng bảng B – Trận mở màn (BO3)",
    teamTag: "SGP",
    opponent: "ALG Queen (ALGQ)",
    score: "Bảng B",
    result: "neutral",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Xuxie & đội hình SGP Ladies",
    note: "Trận mở màn Bảng B của nhà đương kim vô địch Saigon Phantom Ladies.",
    vodUrl: ""
  },

  // ---- APL 2026: Queens Showdown ----
  {
    id: "m-apl-7",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "11/07/2026",
    time: "19:30",
    round: "Chung kết nhánh thua (BO5)",
    teamTag: "SGP",
    opponent: "One Star Esports (1S)",
    score: "2 - 3",
    result: "loss",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Thua sát nút 2–3 sau 5 ván căng thẳng, giành Hạng 3 Quốc tế ($10,000 USD).",
    vodUrl: "https://www.youtube.com/results?search_query=APL+2026+Queens+Showdown+SGP+vs+1S"
  },
  {
    id: "m-apl-6",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "11/07/2026",
    time: "16:00",
    round: "Playoffs – Nhánh thua (BO5)",
    teamTag: "SGP",
    opponent: "ANK Gaming (GCS)",
    score: "3 - 1",
    result: "win",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Phục thù ngọt ngào trước đại diện Đài Bắc Trung Hoa để tiến vào Chung kết nhánh thua.",
    vodUrl: "https://www.youtube.com/results?search_query=APL+2026+Queens+Showdown+SGP+vs+ANK"
  },
  {
    id: "m-apl-5",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "03/07/2026",
    time: "20:00",
    round: "Vòng bảng (BO3)",
    teamTag: "SGP",
    opponent: "One Star Esports (AOG)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Cuộc đối đầu nội bộ khu vực AOG tại Vòng bảng quốc tế.",
    vodUrl: ""
  },
  {
    id: "m-apl-4",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "03/07/2026",
    time: "12:00",
    round: "Vòng bảng (BO3)",
    teamTag: "SGP",
    opponent: "eArena – EA (RPL)",
    score: "2 - 1",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: true,
    mvpBadge: "MVP ván thắng",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Vượt qua đại diện Thái Lan (RPL) 2–1; Shizuka và NgânButter chia nhau MVP 2 ván thắng.",
    vodUrl: "https://www.youtube.com/results?search_query=APL+2026+Queens+Showdown+SGP+vs+eArena"
  },
  {
    id: "m-apl-3",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "02/07/2026",
    time: "14:00",
    round: "Vòng bảng (BO3)",
    teamTag: "SGP",
    opponent: "ANK Gaming (GCS)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Trận vòng bảng gặp đại diện Đài Bắc Trung Hoa (GCS).",
    vodUrl: ""
  },
  {
    id: "m-apl-2",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "01/07/2026",
    time: "18:00",
    round: "Vòng bảng (BO3)",
    teamTag: "SGP",
    opponent: "Relove Deep Cross Gaming (GCS)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Trận vòng bảng ngày 1 gặp hạt giống từ GCS.",
    vodUrl: ""
  },
  {
    id: "m-apl-1",
    tournamentKey: "APL 2026",
    tournamentName: "APL 2026: Queens Showdown",
    date: "01/07/2026",
    time: "12:00",
    round: "Vòng bảng (BO3)",
    teamTag: "SGP",
    opponent: "Team Mazz – MAZ (RPL)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "SGP Shizuka (Mid), NgânButter, LạcHQ, Sen, My, HHương",
    note: "Ra quân quốc tế hoàn hảo với chiến thắng 2–0 trước đại diện Thái Lan (POTM: LạcHQ).",
    vodUrl: "https://www.youtube.com/results?search_query=APL+2026+Queens+Showdown+SGP+vs+Team+Mazz"
  },

  // ---- QOG Spring 2026 ----
  {
    id: "m-qogs-8",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "10/05/2026",
    time: "Chung kết",
    round: "Chung kết Quốc gia (BO5)",
    teamTag: "SGP",
    opponent: "One Star Esports (1S)",
    score: "3 - 0",
    result: "win",
    isPlayoff: true,
    isShizukaMvp: true,
    mvpBadge: "FMVP (3/3 ván)",
    venue: "Nhà thi đấu đa năng tỉnh Quảng Ninh",
    lineup: "SGP Shizuka (Mid), HHương, My, NgânButter, LạcHQ, Sen",
    note: "Đăng quang Vô địch lịch sử 3–0! Shizuka giành MVP cả 3/3 ván đấu, trở thành FMVP đầu tiên của Nữ Vương Đại Chiến & nhận giải Best Interview.",
    vodUrl: "https://www.youtube.com/results?search_query=Chung+ket+Queens+of+Glory+Spring+2026+SGP+vs+1S"
  },
  {
    id: "m-qogs-7",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "02/05/2026",
    time: "19:30",
    round: "Playoffs 3 (BO5)",
    teamTag: "SGP",
    opponent: "Savage Divas (SVD)",
    score: "Thắng",
    result: "win",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), HHương, My, NgânButter, LạcHQ, Sen",
    note: "Giành tấm vé bước vào Chung kết Quốc gia tại Quảng Ninh.",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Spring+2026+SGP+vs+Savage+Divas"
  },
  {
    id: "m-qogs-6",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "02/05/2026",
    time: "16:00",
    round: "Playoffs 1 (BO5)",
    teamTag: "SGP",
    opponent: "One Star Esports (1S)",
    score: "2 - 3",
    result: "loss",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), HHương, My, NgânButter, LạcHQ, Sen",
    note: "Thua sát nút 2–3, xuống nhánh Playoff 3 trước khi trở lại hủy diệt ở Chung kết.",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Spring+2026+Playoffs+SGP+vs+1S"
  },
  {
    id: "m-qogs-5",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "01/05/2026",
    time: "~20:00",
    round: "Vòng bảng – Vòng 5 (BO3)",
    teamTag: "SGP",
    opponent: "Saigon Dino (SGD)",
    score: "Vòng 5",
    result: "neutral",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), HHương, My, NgânButter, LạcHQ, Sen",
    note: "Trận khép lại Ngày 3 Vòng bảng Queens of Glory Spring 2026.",
    vodUrl: ""
  },
  {
    id: "m-qogs-4",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "01/05/2026",
    time: "12:00",
    round: "Vòng bảng – Vòng 4 (BO3)",
    teamTag: "SGP",
    opponent: "Super Nova (SPN)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), HHương, My, NgânButter, LạcHQ, Sen",
    note: "Chiến thắng thuyết phục 2–0 nối dài mạch bất bại vòng bảng.",
    vodUrl: ""
  },
  {
    id: "m-qogs-3",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "30/04/2026",
    time: "16:00",
    round: "Vòng bảng – Vòng 3 (BO3)",
    teamTag: "SGP",
    opponent: "ALG Queen (ALGQ)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), HHương, My, NgânButter, LạcHQ, Sen",
    note: "Thắng nhanh 2–0 (MVP các ván: LạcHQ, Sen).",
    vodUrl: ""
  },
  {
    id: "m-qogs-2",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "30/04/2026",
    time: "12:00",
    round: "Vòng bảng – Vòng 2 (BO3)",
    teamTag: "SGP",
    opponent: "Savage Divas (SVD)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), My (đánh thay HHương), NgânButter, LạcHQ, Sen",
    note: "Chiến thắng 2–0 (MVP: LạcHQ x2).",
    vodUrl: ""
  },
  {
    id: "m-qogs-1",
    tournamentKey: "QOG Spring 2026",
    tournamentName: "Queens of Glory Spring 2026",
    date: "29/04/2026",
    time: "12:00",
    round: "Vòng bảng – Vòng 1 (BO3)",
    teamTag: "SGP",
    opponent: "One Star Esports (1S)",
    score: "2 - 1",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "Thi đấu tập trung (Garena)",
    lineup: "SGP Shizuka (Mid), HHương, NgânButter, LạcHQ, Sen",
    note: "Thắng trận mở màn 2–1 trước đối thủ lớn One Star Esports (MVP: NgânButter x2).",
    vodUrl: "https://www.youtube.com/results?search_query=Queens+of+Glory+Spring+2026+Vong+1+SGP+vs+1S"
  },

  // ---- Vòng Tuyển Chọn SEA Games 33 (08/2025) ----
  {
    id: "m-sg33-5",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "10/08/2025",
    time: "19:00",
    round: "Chung kết (BO5)",
    teamTag: "TDT",
    opponent: "One Star Esports (1S)",
    score: "2 - 3",
    result: "loss",
    isPlayoff: true,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "TDT Shizuka (Mid), LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne, DNP (HLV: PS Man, Trợ lý: HXK)",
    note: "Thua sát nút 2–3 sau 5 ván đấu kịch tính, giành ngôi Á quân.",
    vodUrl: "https://www.youtube.com/results?search_query=Vong+tuyen+chon+SEA+Games+33+Lien+Quan+Nu+TDT+vs+1S"
  },
  {
    id: "m-sg33-4",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "10/08/2025",
    time: "15:00",
    round: "Vòng bảng (BO2)",
    teamTag: "TDT",
    opponent: "TT Gaming (TTG)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "TDT Shizuka (Mid), LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Giành trọn 2–0 để chắc suất vào Chung kết BO5.",
    vodUrl: ""
  },
  {
    id: "m-sg33-3",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "09/08/2025",
    time: "19:30",
    round: "Vòng bảng (BO2)",
    teamTag: "TDT",
    opponent: "One Star Esports (1S)",
    score: "0 - 2",
    result: "loss",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "TDT Shizuka (Mid), LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Trận vòng bảng ngày 1 gặp One Star Esports.",
    vodUrl: ""
  },
  {
    id: "m-sg33-2",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "09/08/2025",
    time: "16:30",
    round: "Vòng bảng (BO2)",
    teamTag: "TDT",
    opponent: "Saigon Phantom Queens (SGP)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: true,
    mvpBadge: "MVP ván thắng",
    venue: "TP. Hồ Chí Minh",
    lineup: "TDT Shizuka (Mid), LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Thắng thuyết phục 2–0 (MVP: Shizuka, BounBoun).",
    vodUrl: "https://www.youtube.com/results?search_query=Vong+tuyen+chon+SEA+Games+33+TDT+vs+SGP"
  },
  {
    id: "m-sg33-1",
    tournamentKey: "VL SEA Games 33",
    tournamentName: "Vòng Tuyển Chọn SEA Games 33",
    date: "09/08/2025",
    time: "13:30",
    round: "Vòng bảng (BO2)",
    teamTag: "TDT",
    opponent: "Team Flash (FL)",
    score: "2 - 0",
    result: "win",
    isPlayoff: false,
    isShizukaMvp: false,
    mvpBadge: "",
    venue: "TP. Hồ Chí Minh",
    lineup: "TDT Shizuka (Mid), LạcHQ, BounBoun, ThThuỷ, Hương/HHương, Quỳnhne",
    note: "Ra quân thuận lợi với chiến thắng 2–0 (MVP: LạcHQ x2).",
    vodUrl: ""
  }
];

// 4. Kho Sự kiện, Trailer & Job (15 hoạt động thật 2022 – 11/2026)
const MEDIA_EVENTS_DATA = [
  {
    id: "me-1",
    category: "Offline & Watch Party",
    year: "2026",
    dateText: "Tháng 11/2026",
    title: "AOV Creator Ceremony 2026 – Lễ Vinh Danh Nhà Sáng Tạo",
    locationOrPlatform: "Tiệc nội bộ Garena (Dịp 10 năm)",
    summary: "Tham dự dạ tiệc tri ân & vinh danh Creator/KOL do Garena tổ chức nhân dịp Liên Quân Mobile tròn 10 tuổi.",
    linkLabel: "Xem kênh TikTok Shi",
    linkUrl: "https://www.tiktok.com/@shizukamoctinh",
    imageUrl: "",
    theme: "rose",
    motif: "crown"
  },
  {
    id: "me-2",
    category: "Offline & Watch Party",
    year: "2026",
    dateText: "07–08/11/2026",
    title: "Liên Quân 10Fest – Thập Niên Gắn Kết",
    locationOrPlatform: "SVĐ Quốc gia Mỹ Đình, Hà Nội",
    summary: "Tham dự chuỗi Đại nhạc hội & Chung kết ĐTDV Mùa Đông 2026 lớn nhất lịch sử 10 năm, giao lưu check-in cùng fan và tuyển thủ.",
    linkLabel: "Tìm recap 10Fest",
    linkUrl: "https://www.youtube.com/results?search_query=Lien+Quan+10Fest+Thap+Nien+Gan+Ket",
    imageUrl: "",
    theme: "berry",
    motif: "stage"
  },
  {
    id: "me-3",
    category: "Trailer & Media",
    year: "2026",
    dateText: "17/10/2026",
    title: "Official Trailer – Queens of Glory Winter 2026 (Slay Party: Squad Up!)",
    locationOrPlatform: "YouTube Liên Quân Mobile eSports",
    summary: "Quay hình trailer khai màn Nữ Vương Đại Chiến Mùa Đông 2026 trong màu áo đương kim vô địch Saigon Phantom Ladies.",
    linkLabel: "Xem Trailer QOG Winter",
    linkUrl: "https://www.youtube.com/results?search_query=Official+Trailer+Queens+of+Glory+Winter+2026",
    imageUrl: "",
    theme: "lavender",
    motif: "camera"
  },
  {
    id: "me-4",
    category: "Offline & Watch Party",
    year: "2026",
    dateText: "11/10/2026 · 19:30",
    title: "Watch Party ĐTDV Mùa Đông 2026 – Đà Nẵng & Đấu cầu Tôm Con",
    locationOrPlatform: "Đà Nẵng (Đồng hành cùng realme)",
    summary: "Khách mời đại diện SGP Ladies (Shizuka, NgânButter, My) cổ vũ trận Siêu Kinh Điển SGP vs FPT x Flash và quay video khám phá Đà Nẵng.",
    linkLabel: "Xem Shorts Watch Party",
    linkUrl: "https://www.youtube.com/results?search_query=Watch+Party+DTDV+Da+Nang+Shizuka+SGP",
    imageUrl: "",
    theme: "peach",
    motif: "team"
  },
  {
    id: "me-5",
    category: "Gameshow & Talkshow",
    year: "2026",
    dateText: "30/08/2026 · 19:30",
    title: "Showmatch 'Hỗn chiến phù hiệu' trên ON Live",
    locationOrPlatform: "Nền tảng ON Live",
    summary: "Streamer sự kiện đặc biệt trên ON Live — phiên phát sóng bùng nổ thu hút hơn 116.395 lượt xem.",
    linkLabel: "Tìm trên ON Live",
    linkUrl: "https://www.google.com/search?q=ON+Live+Shizuka+Hon+chien+phu+hieu",
    imageUrl: "",
    theme: "blush",
    motif: "star"
  },
  {
    id: "me-6",
    category: "Gameshow & Talkshow",
    year: "2026",
    dateText: "28/08/2026 · 19:30",
    title: "Talkshow 'Lộn xộn' cùng Ngân & Shi",
    locationOrPlatform: "Nền tảng ON Live",
    summary: "Khách mời talkshow trực tuyến cùng SGP NgânButter và Nubeco, chia sẻ hậu trường và giao lưu Q&A trực tiếp với fan.",
    linkLabel: "Tìm Talkshow Ngân & Shi",
    linkUrl: "https://www.google.com/search?q=ON+Live+Talkshow+Ngan+va+Shi+Shizuka",
    imageUrl: "",
    theme: "rose",
    motif: "heart"
  },
  {
    id: "me-7",
    category: "Chiến dịch / Job",
    year: "2026",
    dateText: "10–30/08/2026",
    title: "Sự kiện cộng đồng 'Truy Dấu Creator – Bounty Hunter'",
    locationOrPlatform: "Garena Liên Quân Mobile",
    summary: "Góp mặt trong dàn Creator Siêu Sao Liên Quân bị truy dấu (cùng Silas, Văn Lại Gaming, Nguyễn Bé Cỏ...), livestream đánh 5v5 cho người chơi săn thưởng TGG 999.",
    linkLabel: "Xem thông tin sự kiện",
    linkUrl: "https://www.google.com/search?q=Truy+Dau+Creator+Bounty+Hunter+Lien+Quan+Shizuka",
    imageUrl: "",
    theme: "berry",
    motif: "stage"
  },
  {
    id: "me-8",
    category: "Offline & Watch Party",
    year: "2026",
    dateText: "18–19/07/2026",
    title: "Đại Tiệc Kỷ Niệm 10 Năm Liên Quân Mobile (Chung kết APL 2026)",
    locationOrPlatform: "Cung Thể thao Tiên Sơn, Đà Nẵng",
    summary: "Khách mời đặc biệt (SGP Shizuka) giao lưu cùng Tùng Họa Mi, Huy Popper, MC Phương Thảo và dàn khách mời quốc tế (Frozenkiss, KSSA, JellyJane, Mumeow...).",
    linkLabel: "Xem tin sự kiện",
    linkUrl: "https://www.google.com/search?q=Dai+Tiec+Ky+Niem+10+Nam+Lien+Quan+APL+2026+Da+Nang+Shizuka",
    imageUrl: "",
    theme: "peach",
    motif: "bow"
  },
  {
    id: "me-9",
    category: "Trailer & Media",
    year: "2026",
    dateText: "01/07/2026",
    title: "Official Trailer – APL 2026: Queens Showdown (Đi Tìm Nữ Vương Quốc Tế)",
    locationOrPlatform: "YouTube Liên Quân Mobile eSports",
    summary: "Góp mặt trong trailer chính thức giới thiệu đại diện khu vực AOG (Việt Nam) tranh tài quốc tế.",
    linkLabel: "Xem Trailer APL",
    linkUrl: "https://www.youtube.com/results?search_query=Official+Trailer+APL+2026+Queens+Showdown",
    imageUrl: "",
    theme: "lavender",
    motif: "crown"
  },
  {
    id: "me-10",
    category: "Trailer & Media",
    year: "2026",
    dateText: "Tháng 05/2026",
    title: "Series 'Góc nhìn tuyển thủ' (#5 & #6) – Queens of Glory 2026",
    locationOrPlatform: "YouTube Liên Quân Mobile eSports",
    summary: "Nhân vật chính của Tập #5 (Trận Playoffs thắng SD) và Tập #6 (Nữ Vương FMVP hủy diệt 1S tại Chung kết Quốc gia).",
    linkLabel: "Xem Góc nhìn tuyển thủ",
    linkUrl: "https://www.youtube.com/results?search_query=Goc+nhin+tuyen+thu+Queens+of+Glory+2026+Shizuka",
    imageUrl: "",
    theme: "rose",
    motif: "trophy"
  },
  {
    id: "me-11",
    category: "Trailer & Media",
    year: "2026",
    dateText: "27/04/2026",
    title: "Official Trailer & Hậu trường – Queens of Glory Spring 2026",
    locationOrPlatform: "YouTube Liên Quân Mobile eSports",
    summary: "Quay hình Official Trailer 'Claim The 1st Herstory' khai màn giải nữ chuyên nghiệp đầu tiên tại VN cùng SGP & clip hậu trường 'Trailer siêu slay'.",
    linkLabel: "Xem Trailer QOG Spring",
    linkUrl: "https://www.youtube.com/results?search_query=Claim+The+1st+Herstory+Queens+of+Glory+2026",
    imageUrl: "",
    theme: "blush",
    motif: "camera"
  },
  {
    id: "me-12",
    category: "Gameshow & Talkshow",
    year: "2025",
    dateText: "30/01/2025 (Tết 2025)",
    title: "Gameshow 'Siêu Sao Liên Quân – Xuân Ất Tỵ 2025' & Chuỗi Tết 2025",
    locationOrPlatform: "Garena Liên Quân Mobile",
    summary: "Khách mời quay hình gameshow Tết cùng dàn tuyển thủ, BLV & KOL nổi tiếng (Huy Popper, Tùng Họa Mi, Maris, BirdLB, SGP Fish, Lai Bâng...).",
    linkLabel: "Xem Gameshow Tết 2025",
    linkUrl: "https://www.youtube.com/results?search_query=Sieu+Sao+Lien+Quan+Xuan+At+Ty+2025+Shizuka",
    imageUrl: "",
    theme: "peach",
    motif: "star"
  },
  {
    id: "me-13",
    category: "Chiến dịch / Job",
    year: "2024",
    dateText: "10/2024 (CK 18 & 20/10)",
    title: "Chiến dịch Kotex × Liên Quân Mobile – 'Đại Chiến Maxcool'",
    locationOrPlatform: "Kotex × Garena",
    summary: "1 trong 12 nữ Content Creator đồng hành chiến dịch nhãn hàng Kotex, giữ vai trò Đội trưởng đội SKY giành ngôi Á quân Showmatch 20/10.",
    linkLabel: "Tìm chiến dịch Maxcool",
    linkUrl: "https://www.google.com/search?q=Dai+Chien+Maxcool+Kotex+Lien+Quan+Shizuka",
    imageUrl: "",
    theme: "rose",
    motif: "bow"
  },
  {
    id: "me-14",
    category: "Gameshow & Talkshow",
    year: "2024",
    dateText: "09–15/02/2024",
    title: "Gameshow 'Siêu Sao Liên Quân – Xuân Giáp Thìn 2024'",
    locationOrPlatform: "Garena Liên Quân Mobile",
    summary: "Khách mời quay hình chuỗi 3 tập gameshow Tết (Tập 1: Showmatch Luyện Ngục, Tập 2: Thủy Thần Thịnh Nộ, Tập 3).",
    linkLabel: "Xem Gameshow Tết 2024",
    linkUrl: "https://www.youtube.com/results?search_query=Sieu+Sao+Lien+Quan+Xuan+Giap+Thin+2024+Shizuka",
    imageUrl: "",
    theme: "lavender",
    motif: "team"
  },
  {
    id: "me-15",
    category: "Trailer & Media",
    year: "2022",
    dateText: "Sau 08/2022",
    title: "Series hướng dẫn tướng – 'Cô giáo Shizuka' (Raz Đường Giữa)",
    locationOrPlatform: "YouTube Garena Liên Quân Mobile",
    summary: "Quay video hướng dẫn kỹ năng pháp sư sát thủ đường giữa (Raz) chính thức trên kênh Garena với danh hiệu nhà vô địch AUG 2022.",
    linkLabel: "Xem video Cô giáo Shizuka",
    linkUrl: "https://www.youtube.com/results?search_query=Co+giao+Shizuka+huong+dan+choi+Raz+Lien+Quan",
    imageUrl: "",
    theme: "blush",
    motif: "kitty"
  }
];

// 5. Dữ liệu Thư viện ảnh mặc định (3 Album chuẩn: Thi đấu & Nâng cúp · Sự kiện Offline · Cosplay & Đời thường)
let GALLERY_DATA = [
  {
    id: "img-1",
    category: "Thi đấu & Nâng cúp",
    title: "SGP Ladies đăng quang Nữ Vương Đại Chiến",
    date: "10/05/2026",
    caption: "Khoảnh khắc Shizuka cùng Saigon Phantom Ladies đội vương miện vô địch trên sân khấu Chung kết Quốc gia tại Quảng Ninh.",
    imageUrl: "",
    theme: "rose",
    motif: "trophy"
  },
  {
    id: "img-2",
    category: "Thi đấu & Nâng cúp",
    title: "Bảng vinh danh FMVP Chung kết (3/3 ván)",
    date: "10/05/2026",
    caption: "Nữ Vương FMVP đầu tiên trong lịch sử Queens of Glory cùng giải Trả lời phỏng vấn thú vị nhất.",
    imageUrl: "",
    theme: "lavender",
    motif: "crown"
  },
  {
    id: "img-3",
    category: "Sự kiện Offline",
    title: "Liên Quân 10Fest tại SVĐ Mỹ Đình",
    date: "08/11/2026",
    caption: "Giao lưu check-in cùng người hâm mộ và dàn tuyển thủ tại Đại nhạc hội kỷ niệm 10 năm Liên Quân Mobile.",
    imageUrl: "",
    theme: "berry",
    motif: "stage"
  },
  {
    id: "img-4",
    category: "Sự kiện Offline",
    title: "Watch Party ĐTDV Đà Nẵng cùng SGP Ladies",
    date: "11/10/2026",
    caption: "Shizuka, NgânButter và My rạng rỡ cổ vũ trận Siêu Kinh Điển SGP vs FPT x Flash tại điểm cầu Đà Nẵng.",
    imageUrl: "",
    theme: "peach",
    motif: "team"
  },
  {
    id: "img-5",
    category: "Cosplay & Đời thường",
    title: "Bộ ảnh mừng sinh nhật cuối tháng 7",
    date: "07/2026",
    caption: "Góc ảnh nghệ thuật ngọt ngào tone hồng pastel nhân dịp sinh nhật của Shizuka.",
    imageUrl: "",
    theme: "blush",
    motif: "bow"
  },
  {
    id: "img-6",
    category: "Thi đấu & Nâng cúp",
    title: "Tập trung cao độ tại APL 2026 Queens Showdown",
    date: "07/2026",
    caption: "SGP Shizuka đại diện khu vực AOG tranh tài quốc tế cùng các đội hàng đầu RPL và GCS.",
    imageUrl: "",
    theme: "berry",
    motif: "star"
  },
  {
    id: "img-7",
    category: "Sự kiện Offline",
    title: "Đại Tiệc Kỷ Niệm 10 Năm tại Tiên Sơn, Đà Nẵng",
    date: "19/07/2026",
    caption: "Khách mời đặc biệt giao lưu cùng BLV Tùng Họa Mi, Huy Popper, MC Phương Thảo và dàn khách mời quốc tế.",
    imageUrl: "",
    theme: "peach",
    motif: "camera"
  },
  {
    id: "img-8",
    category: "Cosplay & Đời thường",
    title: "Góc stream tone hồng & Hello Kitty",
    date: "11/2026",
    caption: "Không gian quen thuộc nơi Shi giao lưu, leo rank Natalya/Raz và trò chuyện cực dí dỏm cùng mọi người.",
    imageUrl: "",
    theme: "rose",
    motif: "kitty"
  },
  {
    id: "img-9",
    category: "Thi đấu & Nâng cúp",
    title: "Huy chương Vàng lịch sử AUG 2022 tại Thái Lan",
    date: "08/2022",
    caption: "VIE Shizuka cùng ĐT Sinh viên Nữ Việt Nam mang về tấm HCV khu vực đầu tiên cho Liên Quân Mobile Việt Nam.",
    imageUrl: "",
    theme: "blush",
    motif: "heart"
  }
];

// 6. Dữ liệu Lịch Sự Kiện Offline Sáng Đèn (Cập nhật địa điểm & ngày thật của Shi)
let EVENTS_DATA = {
  "2026-05-10": {
    title: "Chung kết Quốc gia – Queens of Glory Spring 2026",
    dateText: "Chủ Nhật, 10/05/2026",
    venue: "Nhà thi đấu đa năng tỉnh Quảng Ninh",
    mapQuery: "Nha thi dau da nang tinh Quang Ninh, Ha Long, Quang Ninh",
    status: "past",
    description: "Saigon Phantom Ladies đánh bại One Star Esports 3–0 để đăng quang ngôi Vô địch đầu tiên. Shizuka giành FMVP (3/3 ván) & giải Trả lời phỏng vấn thú vị nhất!",
    photos: [
      { title: "SGP nâng cúp vô địch", caption: "Khoảnh khắc lịch sử tại Nhà thi đấu đa năng tỉnh Quảng Ninh.", motif: "trophy", theme: "rose", imageUrl: "" },
      { title: "Shizuka nhận danh hiệu FMVP", caption: "Giành MVP cả 3/3 ván đấu trận Chung kết.", motif: "crown", theme: "lavender", imageUrl: "" }
    ]
  },
  "2026-07-18": {
    title: "Đại Tiệc Kỷ Niệm 10 Năm Liên Quân Mobile (Ngày 1)",
    dateText: "Thứ Bảy, 18/07/2026",
    venue: "Cung Thể thao Tiên Sơn, Hải Châu, Đà Nẵng",
    mapQuery: "Cung The thao Tien Son, Da Nang, Vietnam",
    status: "past",
    description: "SGP Shizuka góp mặt với tư cách khách mời đặc biệt trong khuôn khổ Chung kết Tổng APL 2026 cùng dàn BLV và khách mời quốc tế.",
    photos: [
      { title: "Check-in Cung Thể thao Tiên Sơn", caption: "Không khí cuồng nhiệt cùng cộng đồng Liên Quân tại Đà Nẵng.", motif: "stage", theme: "berry", imageUrl: "" }
    ]
  },
  "2026-07-19": {
    title: "Đại Tiệc Kỷ Niệm 10 Năm & Chung kết Tổng APL 2026",
    dateText: "Chủ Nhật, 19/07/2026",
    venue: "Cung Thể thao Tiên Sơn, Hải Châu, Đà Nẵng",
    mapQuery: "Cung The thao Tien Son, Da Nang, Vietnam",
    status: "past",
    description: "Giao lưu trực tiếp cùng Tùng Họa Mi, Huy Popper, MC Phương Thảo và dàn khách mời quốc tế (Frozenkiss, KSSA, JellyJane, Mumeow...).",
    photos: [
      { title: "Giao lưu cùng khán giả Đà Nẵng", caption: "Những khoảnh khắc rạng rỡ của SGP Shizuka tại sự kiện.", motif: "bow", theme: "blush", imageUrl: "" }
    ]
  },
  "2026-10-11": {
    title: "Watch Party ĐTDV Mùa Đông 2026 – Đà Nẵng",
    dateText: "Chủ Nhật, 11/10/2026 · 19:30",
    venue: "Điểm cầu Watch Party Đà Nẵng (Đồng hành cùng realme)",
    mapQuery: "Da Nang, Vietnam",
    status: "past",
    description: "Shizuka, NgânButter và My đại diện SGP Ladies cổ vũ trận Siêu Kinh Điển SGP vs FPT x Flash và quay video khám phá Watch Party Đà Nẵng.",
    photos: [
      { title: "Bộ ba SGP Ladies tại Đà Nẵng", caption: "Shizuka, NgânButter và My giao lưu cực nhiệt cùng người hâm mộ.", motif: "team", theme: "peach", imageUrl: "" }
    ]
  },
  "2026-11-01": {
    title: "Chung kết Nhánh thua – Queens of Glory Winter 2026",
    dateText: "Chủ Nhật, 01/11/2026 · 14:00",
    venue: "VPS Arena, TP. Hồ Chí Minh",
    mapQuery: "Ho Chi Minh City, Vietnam",
    status: "past",
    description: "Saigon Phantom Ladies khép lại hành trình Nữ Vương Đại Chiến Mùa Đông 2026 ở vị trí Hạng 3 (Quý quân) toàn giải.",
    photos: [
      { title: "Thi đấu tại VPS Arena", caption: "Cảm ơn SGP Shizuka và đồng đội vì một mùa giải hết mình!", motif: "heart", theme: "rose", imageUrl: "" }
    ]
  },
  "2026-11-07": {
    title: "Liên Quân 10Fest – Thập Niên Gắn Kết (Ngày 1)",
    dateText: "Thứ Bảy, 07/11/2026",
    venue: "Sân vận động Quốc gia Mỹ Đình, Nam Từ Liêm, Hà Nội",
    mapQuery: "San van dong Quoc gia My Dinh, Ha Noi, Vietnam",
    status: "past",
    description: "Ngày hội đầu tiên của chuỗi sự kiện lớn nhất lịch sử 10 năm Liên Quân Mobile, giao lưu check-in cùng cộng đồng và các tuyển thủ.",
    photos: [
      { title: "Check-in SVĐ Quốc gia Mỹ Đình", caption: "Không khí đại nhạc hội và ngày hội cộng đồng cực hoành tráng.", motif: "camera", theme: "lavender", imageUrl: "" }
    ]
  },
  "2026-11-08": {
    title: "Liên Quân 10Fest – Đại nhạc hội & Chung kết ĐTDV Mùa Đông 2026",
    dateText: "Chủ Nhật, 08/11/2026",
    venue: "Sân vận động Quốc gia Mỹ Đình, Nam Từ Liêm, Hà Nội",
    mapQuery: "San van dong Quoc gia My Dinh, Ha Noi, Vietnam",
    status: "past",
    description: "Tham dự đêm Đại nhạc hội & Chung kết Đấu Trường Danh Vọng Mùa Đông 2026 cùng dàn khách mời, tuyển thủ và cộng đồng người hâm mộ.",
    photos: [
      { title: "Đêm Đại nhạc hội 10Fest", caption: "Kỷ niệm đáng nhớ dịp Liên Quân Mobile tròn 10 tuổi.", motif: "star", theme: "blush", imageUrl: "" }
    ]
  }
};

// 7. Thông tin kênh TikTok cố định của Shizuka
let TIKTOK_PROFILE_DATA = {
  handle: "@shizukamoctinh",
  displayName: "Shizuka (Shi) 🎀",
  tiktokUrl: "https://www.tiktok.com/@shizukamoctinh",
  followers: "128.5K",
  likes: "2.4M",
  usualSchedule: "20:00 - 23:00 (Thường xuyên lên sóng giao lưu & leo rank)",
  liveTitleDemo: "Leo rank buổi tối & tâm sự cùng mọi người nè 🎀✨",
  liveViewersDemo: "Đang phát trực tiếp",
  liveGameDemo: "Liên Quân Mobile · Mid Lane",
  lastStreamNote: "Lần live gần nhất: 19/11/2026 · 3 tiếng 44 phút"
};

// 8. Dữ liệu Lịch sử Live mặc định (sẽ tự động ưu tiên bảng live_sessions từ Supabase)
let LIVE_HISTORY_DATA = {
  "2026-11-18": {
    dateText: "18/11/2026",
    timeRange: "9:12 CH - 11:37 CH",
    duration: "2 tiếng 25 phút",
    title: "Live không mặt",
    topic: "Giao lưu & Chơi game",
    note: "Khung giờ: 9:12 CH - 11:37 CH · 321.4K lượt thích"
  },
  "2026-11-19": {
    dateText: "19/11/2026",
    timeRange: "9:34 CH - 1:18 SA",
    duration: "3 tiếng 44 phút",
    title: "Live không mặt",
    topic: "Giao lưu & Chơi game",
    note: "Khung giờ: 9:34 CH - 1:18 SA · 520.1K lượt thích"
  }
};

// ==================== HÀM ĐỒNG BỘ DỮ LIỆU TỪ SUPABASE ====================
const SUPABASE_CATEGORY_MAP = {
  personal: "Cosplay & Đời thường",
  teammates: "Thi đấu & Nâng cúp",
  achievements: "Thi đấu & Nâng cúp",
  mvp: "Thi đấu & Nâng cúp",
  tournament: "Thi đấu & Nâng cúp",
  offline: "Sự kiện Offline",
  cosplay: "Cosplay & Đời thường",
  "Thi đấu & Nâng cúp": "Thi đấu & Nâng cúp",
  "Sự kiện Offline": "Sự kiện Offline",
  "Cosplay & Đời thường": "Cosplay & Đời thường"
};

function formatVNDate(ymd) {
  if (!ymd || !ymd.includes("-")) return ymd || "";
  const [y, m, d] = ymd.split("-");
  return `${d}/${m}/${y}`;
}

function getTodayYMD() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }  async function syncFromSupabaseIfAvailable() { if (!window.forshiDB) return;  try { const [cfgRes, achRes, photoRes, evRes, liveRes] = await Promise.all([ window.forshiDB.from("site_config").select("*").eq("id", 1).maybeSingle(), window.forshiDB.from("achievements").select("*").order("sort_order", { ascending: true }).order("year", { ascending: false }), window.forshiDB.from("photos").select("*").order("created_at", { ascending: false }), window.forshiDB.from("events").select("*").order("event_date", { ascending: true }), window.forshiDB.from("live_sessions").select("*").order("live_date", { ascending: false }) ]);  // 1. Đồng bộ trạng thái is_live (TRUE / FALSE) và thông tin TikTok từ bảng site_config if (cfgRes.data) { const cfg = cfgRes.data; if (cfg.tiktok_username && cfg.tiktok_username !== "@shizuka") { TIKTOK_PROFILE_DATA.handle = cfg.tiktok_username; } if (cfg.tiktok_url && cfg.tiktok_url !== "https://www.tiktok.com/") { TIKTOK_PROFILE_DATA.tiktokUrl = cfg.tiktok_url.replace(/\$0$/, ""); } if (cfg.live_title) { TIKTOK_PROFILE_DATA.liveTitleDemo = cfg.live_title; } if (typeof cfg.is_live === "boolean") { window.INITIAL_LIVE_STATE = cfg.is_live; } }  // 2. Đồng bộ bảng achievements (chỉ ghi đè nếu bạn đã nạp dữ liệu vào bảng achievements trên Supabase) if (achRes.data && achRes.data.length > 0) { ACHIEVEMENTS_DATA = achRes.data.map((row, idx) => { const placementLower = (row.placement \vert{}\vert{} "").toLowerCase(); let medal = "bronze"; if (placementLower.includes("vô địch") \vert{}\vert{} placementLower.includes("hcv") \vert{}\vert{} placementLower.includes("hạng 1")) { medal = "gold"; } else if (placementLower.includes("á quân") \vert{}\vert{} placementLower.includes("hạng 2")) { medal = "silver"; } return { id: `ach-db-${row.id || idx}`,
          year: String(row.year || "2026"),
          dateLabel: row.date_label || `Năm ${row.year \vert{}\vert{} "2026"}`, placement: row.placement \vert{}\vert{} "Thành tích", medal, tier: row.tier \vert{}\vert{} "Chuyên nghiệp", tournament: row.tournament \vert{}\vert{} "Giải đấu", team: row.team \vert{}\vert{} "Saigon Phantom Ladies (SGP)", awards: row.badge_type && row.badge_type !== "team" ? [row.badge_type.toUpperCase()] : [], prize: row.prize \vert{}\vert{} "", description: row.description \vert{}\vert{} "" }; }); }  // 3. Đồng bộ bảng photos if (photoRes.data && photoRes.data.length > 0) { const themes = ["blush", "peach", "rose", "lavender", "berry"]; const motifs = ["trophy", "crown", "stage", "team", "bow", "star", "camera", "kitty", "heart"]; GALLERY_DATA = photoRes.data.map((row, idx) => ({ id: `img-db-${row.id || idx}`,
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
          venue: row.location_name || "Việt Nam",
          mapQuery: row.location_name || "Ho Chi Minh City, Vietnam",
          mapEmbedUrl: row.map_embed_url || "",
          status: isPast ? "past" : "upcoming",
          description: row.description || "",
          photos: rawPhotos.map((p, i) =>
            typeof p === "string"
              ? { title: `Ảnh sự kiện #${i + 1}`, caption: row.title, imageUrl: p, motif: "camera", theme: "blush" } : p ) }; }); if (Object.keys(mappedEvents).length > 0) { EVENTS_DATA = mappedEvents; } }  // 5. Đồng bộ bảng live_sessions & tự động cập nhật "Lần live gần nhất" if (liveRes.data && liveRes.data.length > 0) { const mappedLives = {}; liveRes.data.forEach((row) => { const dateKey = row.live_date; if (!dateKey) return; mappedLives[dateKey] = { dateText: formatVNDate(dateKey), timeRange: "TikTok Live", duration: row.duration \vert{}\vert{} "2 tiếng+", title: row.title \vert{}\vert{} "Phiên LIVE của Shizuka", topic: "Giao lưu & Chơi game", note: row.note \vert{}\vert{} "" }; });  const sortedDates = Object.keys(mappedLives).sort(); if (sortedDates.length > 0) { LIVE_HISTORY_DATA = mappedLives; const latestKey = sortedDates[sortedDates.length - 1]; const latestSession = mappedLives[latestKey]; const durationText = latestSession.duration ? ` · ${latestSession.duration}` : "";
        TIKTOK_PROFILE_DATA.lastStreamNote = `Lần live gần nhất: ${latestSession.dateText}${durationText}`; } } } catch (err) { console.warn("Đang sử dụng bộ dữ liệu mặc định của forshi:", err); } } ```  ---  ### File 3: `assets/js/main.js` *(Đã xây dựng đầy đủ logic cho cả 7 Tab, Bảng vàng 8/8 cột mốc, Lịch sử thi đấu lọc 2 tầng + Accordion tại chỗ, Kho Sự kiện/Trailer/Job lọc danh mục + năm, Thư viện ảnh 3×2 Laptop & 2×3 Mobile khóa khung, cùng Lịch sử Live tự chọn ngày mới nhất)*  ```javascript /* ========================================================================= LOGIC GIAO DIỆN & TƯƠNG TÁC CHÍNH CHO FORSHI (7 TAB · LAPTOP & MOBILE) ========================================================================= */  const GALLERY_PAGE_SIZE = 6; // Đúng 6 ảnh / 1 trang (3x2 laptop, 2x3 mobile) const VALID_TABS = ["ho-so", "thanh-tich", "lich-su-dau", "su-kien", "thu-vien", "tiktok-live", "am-nhac"];  const MATCH_TOURNAMENT_TABS = ["Tất cả", "QOG Winter 2026", "APL 2026", "QOG Spring 2026", "VL SEA Games 33"]; const MEDIA_CATEGORIES = ["Tất cả", "Offline & Watch Party", "Trailer & Media", "Gameshow & Talkshow", "Chiến dịch / Job"]; const GALLERY_CATEGORIES = ["Tất cả", "Thi đấu & Nâng cúp", "Sự kiện Offline", "Cosplay & Đời thường"];  const state = { activeTab: "ho-so", // Bộ lọc 2 tầng Lịch sử Thi đấu matchTournament: "Tất cả", matchOnlyPlayoffs: false, matchOnlyMvp: false, matchOnlyVod: false, expandedMatchId: null, // Bộ lọc Sự kiện, Trailer & Job mediaCategory: "Tất cả", mediaYear: "Tất cả", // Thư viện ảnh galleryFilter: "Tất cả", galleryPage: 1, // Lịch Sự kiện Offline eventYear: 2026, eventMonth: 10, // Tháng 11 selectedEventDate: "2026-11-08", // Lịch sử TikTok Live liveYear: 2026, liveMonth: 10, selectedLiveDate: "2026-11-19", isLiveDemo: false, // Lightbox lightboxItems: [], lightboxIndex: 0 };  function formatDateKey(year, monthIndex, day) { const m = String(monthIndex + 1).padStart(2, "0"); const d = String(day).padStart(2, "0"); return `${year}-${m}-${d}`;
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

// ==================== CHUYỂN ĐỔI 7 TRANG TAB RIÊNG BIỆT ====================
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

  if (updateHistory && window.location.hash !== `#${targetTab}`) { history.pushState(null, "", `#${targetTab}`);
  }

  window.scrollTo({ top: 0, behavior: "instant" });

  if (targetTab === "thu-vien") {
    syncGalleryHeightLock();
  }
}

// ==================== MINH HỌA SVG PASTEL MẪU (KHI CHƯA GẮN LINK ẢNH THẬT) ====================
function buildArtworkHTML(item, aspectClass = "aspect-[4/3]") {
  const safeTitle = (item.title || "forshi").replace(/'/g, "");
  if (item.imageUrl && item.imageUrl.trim() !== "") {
    return `
      <div class="w-full ${aspectClass} bg-blushSoft overflow-hidden relative">
        <img src="${item.imageUrl}" alt="${safeTitle}"
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             onerror="this.parentElement.innerHTML = window.buildFallbackSVG('${item.theme || 'blush'}', '${item.motif \vert{}\vert{} 'bow'}', '${safeTitle}')" />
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
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" class="w-full h-full block transition-transform duration-500 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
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
      <rect
