// =====================================================
// CẤU HÌNH KẾT NỐI SUPABASE CHO FORSHI
// Link trang web: https://forshi.onrender.com
// Lấy khóa tại: Supabase -> Project Settings -> API
// =====================================================

const SUPABASE_URL = "DAN_PROJECT_URL_CUA_BAN_VAO_DAY";
const SUPABASE_ANON_KEY = "DAN_ANON_PUBLIC_KEY_CUA_BAN_VAO_DAY";

const isSupabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("DAN_PROJECT_URL") &&
  SUPABASE_ANON_KEY.length > 20;

window.forshiDB = isSupabaseConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

window.IS_DEMO_MODE = !isSupabaseConfigured;
