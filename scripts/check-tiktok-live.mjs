/* =========================================================================
   BOT TỰ ĐỘNG KIỂM TRA TIKTOK LIVE CỦA SHIZUKA & GHI VÀO SUPABASE
   ========================================================================= */

const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const TIKTOK_USERNAME = (process.env.TIKTOK_USERNAME || "shizukamoctinh").replace(/^@/, "");

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("Thiếu biến môi trường SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY!");
  process.exit(1);
}

const VN_OFFSET_MS = 7 * 60 * 60 * 1000;

function toVNParts(ms) {
  const d = new Date(ms + VN_OFFSET_MS);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const hour24 = d.getUTCHours();
  const min = String(d.getUTCMinutes()).padStart(2, "0");
  const suffix = hour24 >= 12 ? "CH" : "SA";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return {
    ymd: `${yyyy}-${mm}-${dd}`,
    timeText: `${hour12}:${min} ${suffix}`
  };
}

function formatDurationVN(startMs, endMs) {
  const totalMins = Math.max(1, Math.round((endMs - startMs) / 60000));
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hours === 0) return `${mins} phút`;
  if (mins === 0) return `${hours} tiếng`;
  return `${hours} tiếng ${mins} phút`;
}

function formatLikesShort(num) {
  const n = Number(num || 0);
  if (!n || n <= 0) return "";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M lượt thích`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K lượt thích`;
  return `${n} lượt thích`;
}

// Gọi REST API của Supabase (hỗ trợ cả key mới sb_secret_... lẫn key JWT cũ)
async function supabaseRequest(path, options = {}) {
  const authHeaders = SUPABASE_KEY.startsWith("eyJ")
    ? { Authorization: `Bearer ${SUPABASE_KEY}` }
    : {};

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      ...authHeaders,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Supabase ${res.status}: ${errText}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// Cách 1: Gọi endpoint phòng live web công khai của TikTok
async function checkViaRoomApi() {
  const url = `https://www.tiktok.com/api-live/user/room/?aid=1988&sourceType=54&uniqueId=${encodeURIComponent(TIKTOK_USERNAME)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Accept: "application/json, text/plain, */*",
      "Accept-Language": "vi-VN,vi;q=0.9,en-US;q=0.8",
      Referer: `https://www.tiktok.com/@${TIKTOK_USERNAME}/live`
    }
  });

  if (!res.ok) return null;
  const json = await res.json().catch(() => null);
  const data = json && json.data;
  if (!data || (!data.user && !data.liveRoom)) return null;

  const liveRoom = data.liveRoom || {};
  const user = data.user || {};
  const roomId = String(user.roomId || liveRoom.roomId || "");
  const isLive = Number(liveRoom.status) === 2 && Boolean(roomId && roomId !== "0");

  const startSec = Number(liveRoom.startTime || 0);
  const likeCount = Number(
    liveRoom.likeCount ||
    (liveRoom.liveRoomStats && liveRoom.liveRoomStats.likeCount) ||
    0
  );

  return {
    isLive,
    roomId,
    title: String(liveRoom.title || "").trim(),
    startMs: startSec > 1_600_000_000 ? startSec * 1000 : Date.now(),
    likeCount
  };
}

// Cách 2 (dự phòng): Đọc JSON nhúng trong trang @shizukamoctinh/live
async function checkViaLivePageHtml() {
  const url = `https://www.tiktok.com/@${encodeURIComponent(TIKTOK_USERNAME)}/live`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "vi-VN,vi;q=0.9,en-US;q=0.8"
    }
  });

  if (!res.ok) return null;
  const html = await res.text();
  if (!html || html.length < 5000) return null;

  const match =
    html.match(/<script id="SIGI_STATE"[^>]*>([\s\S]*?)<\/script>/) ||
    html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) return null;

  let parsed = null;
  try {
    parsed = JSON.parse(match[1]);
  } catch (e) {
    return null;
  }

  const liveUserInfo =
    parsed?.LiveRoom?.liveRoomUserInfo ||
    parsed?.__DEFAULT_SCOPE__?.["webapp.live-detail"]?.liveRoomUserInfo;
  if (!liveUserInfo) return null;

  const liveRoom = liveUserInfo.liveRoom || {};
  const user = liveUserInfo.user || {};
  const roomId = String(user.roomId || liveRoom.roomId || "");
  const isLive = Number(liveRoom.status) === 2 && Boolean(roomId && roomId !== "0");
  const startSec = Number(liveRoom.startTime || 0);
  const likeCount = Number(
    liveRoom.likeCount ||
    (liveRoom.liveRoomStats && liveRoom.liveRoomStats.likeCount) ||
    0
  );

  return {
    isLive,
    roomId,
    title: String(liveRoom.title || "").trim(),
    startMs: startSec > 1_600_000_000 ? startSec * 1000 : Date.now(),
    likeCount
  };
}

async function fetchTikTokLiveStatus() {
  const r1 = await checkViaRoomApi().catch(() => null);
  if (r1) return r1;
  const r2 = await checkViaLivePageHtml().catch(() => null);
  if (r2) return r2;
  return null;
}

async function main() {
  const status = await fetchTikTokLiveStatus();
  if (!status) {
    console.warn("Không đọc được phản hồi từ TikTok ở lượt này (có thể bị giới hạn tạm). Giữ nguyên trạng thái cũ.");
    return;
  }

  const rows = await supabaseRequest("site_config?id=eq.1&select=*");
  const cfg = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  if (!cfg) {
    console.error("Không tìm thấy dòng id=1 trong bảng site_config!");
    process.exit(1);
  }

  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();

  // TRƯỜNG HỢP 1: SHI ĐANG LIVE
  if (status.isLive) {
    const isNewRoom = !cfg.is_live || (status.roomId && cfg.live_room_id !== status.roomId);
    const startedAtIso = isNewRoom
      ? new Date(status.startMs).toISOString()
      : (cfg.live_started_at || new Date(status.startMs).toISOString());
    const bestLikes = Math.max(
      isNewRoom ? 0 : Number(cfg.live_like_count || 0),
      Number(status.likeCount || 0)
    );

    const payload = {
      is_live: true,
      live_room_id: status.roomId || cfg.live_room_id || null,
      live_started_at: startedAtIso,
      live_last_seen_at: nowIso,
      live_like_count: bestLikes
    };
    if (status.title) payload.live_title = status.title;

    await supabaseRequest("site_config?id=eq.1", {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(payload)
    });

    console.log(`[LIVE] @${TIKTOK_USERNAME} đang phát sóng (room=${status.roomId}, likes=${bestLikes}).`);
    return;
  }

  // TRƯỜNG HỢP 2: SHI VỪA TẮT LIVE -> CHỐT LỊCH SỬ VÀO live_sessions
  if (cfg.is_live) {
    const startMs = cfg.live_started_at ? Date.parse(cfg.live_started_at) : nowMs - 10 * 60 * 1000;
    const endMs = nowMs;
    const durationMin = Math.round((endMs - startMs) / 60000);

    if (durationMin >= 3) {
      const startVN = toVNParts(startMs);
      const endVN = toVNParts(endMs);
      const durationText = formatDurationVN(startMs, endMs);
      const likesText = formatLikesShort(cfg.live_like_count);
      const noteText = likesText
        ? `Khung giờ: ${startVN.timeText} - ${endVN.timeText} · ${likesText}`
        : `Khung giờ: ${startVN.timeText} - ${endVN.timeText}`;
      const sessionTitle = (cfg.live_title || "").trim() || "Phiên LIVE của Shizuka";

      const existing = await supabaseRequest(
        `live_sessions?live_date=eq.${encodeURIComponent(startVN.ymd)}&select=id&limit=1`
      );

      if (Array.isArray(existing) && existing.length > 0) {
        await supabaseRequest(`live_sessions?id=eq.${existing[0].id}`, {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            title: sessionTitle,
            duration: durationText,
            note: noteText
          })
        });
      } else {
        await supabaseRequest("live_sessions", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            live_date: startVN.ymd,
            title: sessionTitle,
            duration: durationText,
            note: noteText
          })
        });
      }

      console.log(`[ENDED] Đã lưu lịch sử live ngày ${startVN.ymd}: ${durationText} (${noteText}).`);
    }

    await supabaseRequest("site_config?id=eq.1", {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        is_live: false,
        live_room_id: null,
        live_started_at: null,
        live_last_seen_at: null,
        live_like_count: 0
      })
    });
    return;
  }

  console.log(`[OFFLINE] @${TIKTOK_USERNAME} hiện chưa lên live.`);
}

main().catch((err) => {
  console.error("Lỗi đồng bộ TikTok Live:", err);
  process.exit(1);
});
