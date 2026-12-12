const SUPABASE_URL = "https://iigyjpsfxzovzahumrjb.supabase.co";
const SUPABASE_KEY = "sb_publishable_XCdmEx2zt5U1TNJ_4OVPsQ_ct1qhM7g";

let supabasePromise = null;

console.log("Loaded script.js");

export async function getSupabase() {
  if (!supabasePromise) {
    supabasePromise = import("https://esm.sh/@supabase/supabase-js@2")
      .then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_KEY))
      .catch((error) => {
        supabasePromise = null;
        throw error;
      });
  }
  return supabasePromise;
}

export function formatRupiah(value) {
  return "Rp" + Number(value || 0).toLocaleString("id-ID");
}

export async function saveOrderRecord(cartItems) {
  if (!Array.isArray(cartItems) || !cartItems.length) return false;

  const supabase = await getSupabase();
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();
  if (sessionError) throw sessionError;

  const user = sessionData.session?.user;
  if (!user) return false;

  const items = cartItems.map((item) => ({
    name: String(item.name),
    price: Number(item.price),
    quantity: Number(item.quantity),
    category: String(item.category || ""),
    features: Array.isArray(item.features) ? item.features : [],
  }));

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const { error } = await supabase.from("orders").insert({
    user_id: user.id,
    items,
    total,
  });

  if (error) throw error;
  return true;
}

export async function getOrderHistory(userId) {
  if (!userId) return [];

  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("orders")
    .select("id, items, total, status, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}