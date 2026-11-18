// =====================================================
// CẤU HÌNH KẾT NỐI SUPABASE CHO FORSHI
// =====================================================

const SUPABASE_URL = "https://nznpzgcqpycfqwhixmzz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_rkL10n7pl0McOPOrUR0Kcg_pyLY8wEu";

const isSupabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("DAN_PROJECT_URL") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("DAN_");

window.forshiDB = isSupabaseConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

window.IS_DEMO_MODE = !isSupabaseConfigured;
