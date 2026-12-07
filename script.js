// database //
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://iigyjpsfxzovzahumrjb.supabase.co";
const SUPABASE_KEY = "sb_publishable_XCdmEx2zt5U1TNJ_4OVPsQ_ct1qhM7g";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
//database//

// ==========================================
// PRODUCT DATA
// Harga mengikuti price list yang diberikan.
// ==========================================

const categories = [
  { id: "core", name: "Core Server System", icon: "⚙️" },
  { id: "world", name: "World & Configuration", icon: "🌍" },
  { id: "economy", name: "Economy System", icon: "💰" },
  { id: "survival", name: "Survival & SMP", icon: "🌿" },
  { id: "pvp", name: "PvP & Combat", icon: "⚔️" },
  { id: "minigames", name: "Minigames & Events", icon: "🎮" },
  { id: "cosmetic", name: "Cosmetic & Experience", icon: "✨" },
  { id: "security", name: "Security & Management", icon: "🛡️" },
  { id: "installation", name: "Plugin Installation", icon: "🔌" },
];

// Format: [nama, harga, kategori, ikon, deskripsi]
const products = [
  // CORE SERVER SYSTEM
  [
    "Rank Setup",
    5000,
    "core",
    "🏷️",
    "Konfigurasi rank dan permission dasar.",
    "per rank",
  ],
  [
    "Tab & Scoreboard",
    10000,
    "core",
    "📊",
    "Tampilan tab dan scoreboard server.",
  ],
  [
    "Gacha / Crate",
    5000,
    "core",
    "🎰",
    "Setup sistem crate dan reward.",
    "per crate",
  ],
  ["Quest System", 10000, "core", "📜", "Sistem quest untuk pemain."],
  ["Custom Quest", 5000, "core", "📝", "Pembuatan quest tambahan."],
  ["Daily Rewards", 5000, "core", "🎁", "Reward harian untuk pemain."],
  ["Land Claim", 5000, "core", "🏡", "Sistem perlindungan wilayah."],
  [
    "Land Claim Custom Config",
    5000,
    "core",
    "🔧",
    "Penyesuaian konfigurasi land claim.",
  ],
  ["Shop / Sell", 10000, "core", "🛒", "Sistem jual beli item."],
  ["Shop Custom Config", 10000, "core", "⚙️", "Penyesuaian konfigurasi shop."],
  ["Order System", 5000, "core", "📋", "Sistem pemesanan item atau layanan."],
  ["Leaderboard", 5000, "core", "🏆", "Papan peringkat pemain."],
  ["Custom Leaderboard", 5000, "core", "📈", "Penyesuaian leaderboard."],
  [
    "Leaderboard Custom Content",
    5000,
    "core",
    "📝",
    "Penambahan konten leaderboard.",
  ],
  ["Auction House", 10000, "core", "⚖️", "Sistem lelang item antar pemain."],
  ["Homes System", 5000, "core", "🏠", "Sistem penyimpanan lokasi pemain."],
  ["Player Vaults", 5000, "core", "🔐", "Penyimpanan tambahan pemain."],
  ["Backpack", 5000, "core", "🎒", "Inventaris tambahan."],
  ["Death Chest", 5000, "core", "💀", "Penyimpanan item setelah pemain mati."],
  ["Playtime Rewards", 5000, "core", "⏱️", "Reward berdasarkan waktu bermain."],
  ["AFK Rewards", 5000, "core", "🌙", "Reward untuk pemain AFK."],

  // WORLD & CONFIGURATION
  [
    "World / Map Setup",
    5000,
    "world",
    "🌍",
    "Pengaturan world dan map server.",
  ],
  [
    "Permission Setup",
    5000,
    "world",
    "🔑",
    "Pengaturan permission.",
    "per rank",
  ],
  [
    "NPC Setup",
    3000,
    "world",
    "👥",
    "Pembuatan dan konfigurasi NPC.",
    "per 2 NPC",
  ],
  ["Custom GUI", 5000, "world", "🖥️", "Pembuatan menu GUI custom.", "per menu"],
  ["WorldGuard", 5000, "world", "🛡️", "Instalasi dan konfigurasi WorldGuard."],
  ["WorldEdit", 5000, "world", "🪓", "Instalasi dan konfigurasi WorldEdit."],
  ["AuthMe", 10000, "world", "🔐", "Sistem autentikasi pemain."],
  ["Multiverse", 5000, "world", "🌐", "Pengaturan multi-world."],
  ["Server Selector", 5000, "world", "📌", "Menu pemilihan server."],
  ["Custom MOTD", 3000, "world", "📝", "Penyesuaian pesan server."],
  ["Maintenance Mode", 3000, "world", "🔧", "Mode maintenance server."],

  // ECONOMY SYSTEM
  ["Token System", 5000, "economy", "🪙", "Sistem mata uang token."],
  ["Token Shop", 5000, "economy", "🛍️", "Toko menggunakan token."],
  [
    "Token AFK Zone",
    5000,
    "economy",
    "💤",
    "Area AFK untuk mendapatkan token.",
  ],
  ["Credits System", 5000, "economy", "💳", "Sistem mata uang credits."],
  ["Credits Shop", 5000, "economy", "🛒", "Toko menggunakan credits."],
  ["Random Teleport", 5000, "economy", "🎲", "Sistem teleportasi acak."],
  ["RTP GUI", 5000, "economy", "🧭", "Menu random teleport."],
  ["Clear Lag", 5000, "economy", "🧹", "Pengaturan pembersihan entitas."],
  ["Kits Setup", 5000, "economy", "🎒", "Pembuatan kit pemain.", "per rank"],
  ["Vote System", 15000, "economy", "🗳️", "Sistem voting server."],
  [
    "Custom Skript",
    5000,
    "economy",
    "⚙️",
    "Pembuatan skrip custom.",
    "Rp5.000–10.000",
  ],
  ["Custom Fishing", 5000, "economy", "🎣", "Fitur memancing custom."],
  ["Mob Catcher", 5000, "economy", "🐄", "Fitur menangkap mob."],
  ["Custom Enchant", 10000, "economy", "✨", "Pembuatan enchant custom."],
  ["Spawner Upgrade", 5000, "economy", "🧱", "Sistem upgrade spawner."],

  // SURVIVAL & SMP
  ["Player Warp", 5000, "survival", "🌀", "Sistem warp milik pemain."],
  ["Team System", 5000, "survival", "👥", "Sistem tim pemain."],
  [
    "Team Custom Config",
    5000,
    "survival",
    "🔧",
    "Penyesuaian konfigurasi team.",
  ],
  ["Skills Plugin", 5000, "survival", "⭐", "Sistem skill pemain."],
  ["Bank System", 5000, "survival", "🏦", "Sistem penyimpanan uang."],
  ["Trade System", 5000, "survival", "🤝", "Sistem pertukaran item."],
  ["Jobs System", 5000, "survival", "⛏️", "Sistem pekerjaan pemain."],
  ["Jobs Custom Rewards", 5000, "survival", "🎁", "Reward pekerjaan custom."],
  ["Smart Spawner", 5000, "survival", "🐾", "Sistem smart spawner."],
  [
    "Smart Spawner Custom Config",
    5000,
    "survival",
    "🔧",
    "Penyesuaian konfigurasi spawner.",
  ],
  ["Pet System", 10000, "survival", "🐶", "Sistem pet pemain."],
  ["Gadget System", 5000, "survival", "🎮", "Fitur gadget server."],
  ["Supply Drop", 10000, "survival", "📦", "Sistem supply drop."],

  // PVP & COMBAT
  ["Killstreak", 5000, "pvp", "🔥", "Sistem reward kill beruntun."],
  ["Combat Tag", 5000, "pvp", "⚔️", "Sistem penanda saat combat."],
  ["K/D Statistics", 5000, "pvp", "📊", "Statistik kill dan death."],
  ["Bounty System", 5000, "pvp", "🎯", "Sistem bounty pemain."],
  ["Duels System", 10000, "pvp", "🥊", "Sistem duel antar pemain."],
  ["Arena Setup", 5000, "pvp", "🏟️", "Konfigurasi arena PvP."],
  ["PvP Toggle", 3000, "pvp", "🛡️", "Pengaturan PvP on/off."],
  [
    "Combat Log Protection",
    5000,
    "pvp",
    "🚫",
    "Perlindungan saat pemain keluar ketika combat.",
  ],
  ["Custom PvP Kits", 5000, "pvp", "🎒", "Pembuatan kit PvP."],
  ["Kill Rewards", 5000, "pvp", "💰", "Reward ketika mengalahkan pemain."],
  ["Elo / Ranking", 10000, "pvp", "🏅", "Sistem peringkat berbasis Elo."],
  ["Kill Effects", 5000, "pvp", "✨", "Efek setelah mendapatkan kill."],
  ["Death Effects", 5000, "pvp", "💀", "Efek ketika pemain mati."],

  // MINIGAMES & EVENTS
  ["Parkour System", 5000, "minigames", "🏃", "Sistem parkour."],
  ["Spleef Arena", 5000, "minigames", "❄️", "Konfigurasi arena Spleef."],
  ["Dropper Setup", 5000, "minigames", "🕳️", "Setup permainan Dropper."],
  ["Event Scheduler", 5000, "minigames", "📅", "Penjadwalan event."],
  ["Event Rewards", 5000, "minigames", "🎁", "Reward untuk peserta event."],
  [
    "King of The Hill",
    10000,
    "minigames",
    "👑",
    "Sistem permainan King of The Hill.",
  ],
  [
    "Custom Event Skript",
    5000,
    "minigames",
    "📜",
    "Skrip event custom.",
    "Rp5.000–10.000",
  ],
  ["Event Announcement", 3000, "minigames", "📢", "Pengumuman event."],
  ["Event Leaderboard", 5000, "minigames", "🏆", "Papan peringkat event."],

  // COSMETIC & EXPERIENCE
  ["Cosmetic System", 15000, "cosmetic", "👒", "Sistem kosmetik pemain."],
  ["Custom Cosmetic Shop", 10000, "cosmetic", "🛍️", "Toko kosmetik custom."],
  ["Custom Cosmetic Config", 10000, "cosmetic", "⚙️", "Konfigurasi kosmetik."],
  ["Join Effects", 5000, "cosmetic", "🎉", "Efek ketika pemain bergabung."],
  ["Particle Effects", 5000, "cosmetic", "🌈", "Efek partikel custom."],
  ["Chat Tags", 3000, "cosmetic", "🏷️", "Tag khusus pada chat."],
  ["Custom Prefix", 3000, "cosmetic", "👑", "Prefix custom pemain."],
  ["Custom Titles", 3000, "cosmetic", "💬", "Title custom."],
  ["Gadget Effects", 5000, "cosmetic", "🎮", "Efek gadget."],
  ["Emote System", 5000, "cosmetic", "🎭", "Sistem emote pemain."],
  ["Player Disguise", 5000, "cosmetic", "🥷", "Sistem penyamaran pemain."],

  // SECURITY & MANAGEMENT
  [
    "AntiCheat Standard",
    10000,
    "security",
    "🚨",
    "Konfigurasi anticheat standar.",
  ],
  ["Anti Bot Config", 5000, "security", "🤖", "Konfigurasi perlindungan bot."],
  ["Anti VPN Config", 5000, "security", "🌐", "Konfigurasi anti-VPN."],
  ["Chat Filter", 3000, "security", "🚫", "Filter pesan chat."],
  ["Anti Spam", 3000, "security", "💬", "Perlindungan spam chat."],
  ["Staff Mode", 5000, "security", "🕵️", "Mode khusus staff."],
  ["Staff Chat", 3000, "security", "🔒", "Chat khusus staff."],
  ["Report System", 5000, "security", "📩", "Sistem laporan pemain."],
  ["Punishment GUI", 5000, "security", "⚖️", "Menu pengelolaan hukuman."],
  ["Playtime Tracker", 3000, "security", "📊", "Pelacakan waktu bermain."],
  ["Custom Join / Quit", 3000, "security", "📨", "Pesan join dan quit custom."],

  // PLUGIN INSTALLATION
  [
    "Floodgate",
    5000,
    "installation",
    "🌉",
    "Instalasi dan konfigurasi Floodgate.",
  ],
  ["Geyser", 10000, "installation", "📱", "Instalasi dan konfigurasi Geyser."],
  ["Essentials", 5000, "installation", "📦", "Instalasi Essentials."],
  ["EssentialsChat", 5000, "installation", "💬", "Instalasi EssentialsChat."],
  ["Skin Plugins", 5000, "installation", "👕", "Instalasi plugin skin."],
  ["ViaVersion", 5000, "installation", "🔄", "Instalasi ViaVersion."],
  ["ViaBackwards", 5000, "installation", "⏪", "Instalasi ViaBackwards."],
  ["PlaceholderAPI", 3000, "installation", "📌", "Instalasi PlaceholderAPI."],
  ["GSit", 3000, "installation", "🪑", "Instalasi GSit."],
  ["MiniMOTD", 3000, "installation", "🖥️", "Instalasi MiniMOTD."],
];

// ==========================================
// SERVER PACKAGES
// ==========================================

const packages = {
  "survival-economy": {
    name: "Survival Economy",
    price: 100000,
    features: [
      "Lobby",
      "ShopGUI",
      "Vault",
      "RTP",
      "Land Claim",
      "Skills",
      "Rank & Permission",
      "Geyser (Crossplay)",
      "Auction House",
      "Trade",
      "Essentials",
      "NPC",
      "Lag Fixer",
      "WorldEdit",
      "WorldGuard",
      "Multiverse Core",
    ],
  },
  "survival-anarchy": {
    name: "Survival Anarchy",
    price: 75000,
    features: [
      "Lobby",
      "RTP",
      "Skills",
      "Rank",
      "Geyser (Crossplay)",
      "Rank & Permission",
      "Essentials",
      "NPC",
      "Lag Fixer",
      "WorldEdit",
      "WorldGuard",
      "Multiverse Core",
    ],
  },
};

// ==========================================
// CATALOG
// ==========================================

let activeCategory = "all";
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("egeria_cart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch (error) {
  cart = [];
}

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const categoryTabs = document.getElementById("categoryTabs");

function rupiah(value) {
  return "Rp" + Number(value).toLocaleString("id-ID");
}

function addPackageToCart(packageId) {
  const selected = packages[packageId];
  if (!selected) return;

  const existing = cart.find((item) => item.id === packageId);
  if (existing) {
    existing.quantity = Number(existing.quantity || 0) + 1;
  } else {
    cart.push({
      id: packageId,
      name: selected.name,
      price: selected.price,
      quantity: 1,
      category: "Server Package",
      features: selected.features,
    });
  }

  saveCart();
  showToast(selected.name + " ditambahkan ke keranjang");
}

window.addPackageToCart = addPackageToCart;

function getCategory(id) {
  return categories.find((category) => category.id === id);
}

function renderCategoryOptions() {
  categorySelect.innerHTML += categories
    .map(
      (category) => `<option value="${category.id}">${category.name}</option>`,
    )
    .join("");

  categoryTabs.innerHTML = `
      <button class="category-tab active" data-category="all">All Services</button>
      ${categories
        .map(
          (category) => `
        <button class="category-tab" data-category="${category.id}">
          ${category.name}
        </button>
      `,
        )
        .join("")}
    `;

  categoryTabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      categorySelect.value = activeCategory;
      updateActiveTabs();
      renderProducts();
    });
  });
}

function updateActiveTabs() {
  categoryTabs.querySelectorAll("button").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.category === activeCategory,
    );
  });
}

function renderProducts() {
  const keyword = searchInput.value.toLowerCase().trim();

  const filtered = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product[2] === activeCategory;

    const matchesSearch = product.join(" ").toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  document.getElementById("resultCount").textContent =
    `${filtered.length} layanan ditemukan`;

  if (!filtered.length) {
    productGrid.innerHTML = `
        <div class="empty-state">
          <h3>Tidak ada layanan ditemukan.</h3>
          <p>Coba kata kunci atau kategori lainnya.</p>
        </div>
      `;
    return;
  }

  productGrid.innerHTML = filtered
    .map((product, index) => {
      const category = getCategory(product[2]);

      return `
        <article class="product-card">
          <div class="product-top">
            <span class="product-category">${category.name}</span>
            <span class="product-icon">${product[3]}</span>
          </div>

          <h3>${product[0]}</h3>
          <p>${product[4]}</p>

          <div class="product-bottom">
            <div class="product-price">
              ${rupiah(product[1])}
              ${product[5] ? `<small>/ ${product[5].replace("per ", "")}</small>` : ""}
            </div>
            <button
              class="add-button"
              aria-label="Tambah ${product[0]}"
              onclick="addToCart(${products.indexOf(product)})"
            >+</button>
          </div>
        </article>
      `;
    })
    .join("");
}

searchInput.addEventListener("input", renderProducts);

categorySelect.addEventListener("change", () => {
  activeCategory = categorySelect.value;
  updateActiveTabs();
  renderProducts();
});

// ==========================================
// CART
// ==========================================

function saveCart() {
  localStorage.setItem("egeria_cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productIndex) {
  const product = products[productIndex];
  if (!product) return;

  const existing = cart.find((item) => item.name === product[0]);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: product[0],
      price: product[1],
      quantity: 1,
      category: product[2],
    });
  }

  saveCart();
  showToast(`${product[0]} ditambahkan ke keranjang`);
}

function changeQuantity(index, amount) {
  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = rupiah(total);

  const cartItems = document.getElementById("cartItems");

  if (!cart.length) {
    cartItems.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:35px;margin-bottom:12px">🛒</div>
          <h3>Keranjang masih kosong</h3>
          <p style="margin-top:7px">Pilih layanan yang kamu butuhkan.</p>
        </div>
      `;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <div class="cart-item-price">${rupiah(item.price)} / item</div>
          ${item.features ? `<details class="cart-package-details"><summary>Lihat isi paket</summary><p>${item.features.join(" · ")}</p></details>` : ""}
          <div class="quantity">
            <button onclick="changeQuantity(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeItem(${index})">Hapus</button>
      </div>
    `,
    )
    .join("");
}

function toggleCart(open) {
  document.getElementById("overlay").classList.toggle("show", open);
  document.getElementById("cartDrawer").classList.toggle("show", open);
  document.body.style.overflow = open ? "hidden" : "";
}

// ==========================================
// ORDER SUMMARY
// ==========================================

async function copyOrder() {
  if (!cart.length) {
    showToast("Keranjang masih kosong");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let message = "HALO EGERIA NETWORK!\n";
  message += "Saya ingin memesan layanan berikut:\n\n";

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name}\n`;
    message += `   Jumlah: ${item.quantity}\n`;
    message += `   Harga: ${rupiah(item.price * item.quantity)}\n`;
    if (item.features) {
      message += `   Isi paket: ${item.features.join(", ")}\n`;
    }
    message += "\n";
  });

  message += "--------------------------\n";
  message += `TOTAL: ${rupiah(total)}\n`;
  message += "--------------------------\n\n";
  message += "Mohon informasi untuk proses selanjutnya. Terima kasih!";

  let savedToDatabase = false;
  try {
    savedToDatabase = await saveOrderToDatabase();
  } catch (error) {
    showToast("Detail disalin, tetapi gagal disimpan ke database.");
    console.error("Gagal menyimpan pesanan:", error);
  }

  try {
    await navigator.clipboard.writeText(message);
    showToast(
      savedToDatabase
        ? "Pesanan disalin dan tersimpan di akunmu."
        : "Detail disalin. Login untuk menyimpan riwayat pesanan."
    );
  } catch (error) {
    const textArea = document.createElement("textarea");
    textArea.value = message;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
    showToast("Detail pesanan berhasil disalin!");
  }
}

// ==========================================
// SUPABASE AUTH + ORDER DATABASE
// ==========================================

let authMode = "login";
let currentUser = null;

function openAuthModal() {
  const modal = document.getElementById("accountModal");
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (window.location.hash !== "#account") {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}#account`);
  }
  refreshAuthState();
}

function closeAuthModal() {
  const modal = document.getElementById("accountModal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (window.location.hash === "#account") {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }
}

function setAuthFeedback(message, isError = false) {
  const feedback = document.getElementById("authFeedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.style.color = isError ? "#e87878" : "#83bd91";
}

function setAuthMode(mode) {
  authMode = mode;
  const isLogin = mode === "login";
  document.getElementById("authTitle")?.replaceChildren(
    document.createTextNode(isLogin ? "Akun " : "Buat akun "),
    Object.assign(document.createElement("span"), { textContent: "." })
  );
  document.getElementById("authDescription").textContent = isLogin
    ? "Masuk untuk menyimpan dan melihat riwayat pesananmu."
    : "Daftar menggunakan email untuk mulai menyimpan pesanan.";
  document.getElementById("authSubmit").textContent = isLogin ? "Masuk" : "Daftar";
  document.getElementById("authSwitchText").textContent = isLogin
    ? "Belum punya akun?"
    : "Sudah punya akun?";
  document.getElementById("authModeToggle").textContent = isLogin ? "Daftar" : "Masuk";
  document.getElementById("authPassword").autocomplete = isLogin
    ? "current-password"
    : "new-password";
  setAuthFeedback("");
}

async function refreshAuthState() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    setAuthFeedback(error.message, true);
    return;
  }
  currentUser = data.session?.user ?? null;
  renderAuthState();
}

function renderAuthState() {
  const signedOut = document.getElementById("authSignedOut");
  const signedIn = document.getElementById("authSignedIn");
  const accountButton = document.getElementById("accountButton");
  if (!signedOut || !signedIn) return;

  signedOut.hidden = Boolean(currentUser);
  signedIn.hidden = !currentUser;
  if (accountButton) {
    accountButton.textContent = currentUser
      ? (currentUser.email?.split("@")[0] || "Akun")
      : "Masuk";
  }
  if (currentUser) {
    document.getElementById("authUserEmail").textContent = currentUser.email || "";
    loadOrderHistory();
  }
}

async function submitAuthForm(event) {
  event.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const submit = document.getElementById("authSubmit");
  submit.disabled = true;
  submit.textContent = authMode === "login" ? "Memproses..." : "Mendaftarkan...";

  try {
    if (authMode === "login") {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      currentUser = data.user;
      renderAuthState();
      setAuthFeedback("Berhasil masuk.");
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      if (data.session) {
        currentUser = data.user;
        renderAuthState();
        setAuthFeedback("Akun berhasil dibuat dan kamu sudah masuk.");
      } else {
        setAuthFeedback("Pendaftaran berhasil. Periksa email untuk verifikasi sebelum masuk.");
      }
    }
  } catch (error) {
    setAuthFeedback(error.message || "Autentikasi gagal. Coba lagi.", true);
  } finally {
    submit.disabled = false;
    submit.textContent = authMode === "login" ? "Masuk" : "Daftar";
  }
}

async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    setAuthFeedback(error.message, true);
    return;
  }
  currentUser = null;
  renderAuthState();
  setAuthMode("login");
  setAuthFeedback("Kamu sudah keluar.");
}

async function saveOrderToDatabase() {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  const user = sessionData.session?.user;
  if (!user) return false;

  const items = cart.map((item) => ({
    name: String(item.name),
    price: Number(item.price),
    quantity: Number(item.quantity),
    category: String(item.category || ""),
    features: Array.isArray(item.features) ? item.features : [],
  }));
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const { error } = await supabase.from("orders").insert({
    user_id: user.id,
    items,
    total,
  });
  if (error) throw error;
  await loadOrderHistory();
  return true;
}

async function loadOrderHistory() {
  const history = document.getElementById("orderHistory");
  if (!history || !currentUser) return;

  history.innerHTML = '<p class="account-muted">Memuat riwayat...</p>';
  const { data, error } = await supabase
    .from("orders")
    .select("id, items, total, status, created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) {
    history.innerHTML = '<p class="account-muted">Riwayat belum dapat dimuat.</p>';
    return;
  }
  if (!data.length) {
    history.innerHTML = '<p class="account-muted">Belum ada pesanan tersimpan.</p>';
    return;
  }

  history.innerHTML = data.map((order) => {
    const date = new Date(order.created_at).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const count = Array.isArray(order.items)
      ? order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
      : 0;
    return `<div class="order-history-item">
      <strong>${rupiah(order.total)} · ${count} item</strong>
      <span>${date} · ${order.status}</span>
    </div>`;
  }).join("");
}

document.getElementById("authForm")?.addEventListener("submit", submitAuthForm);
document.getElementById("authModeToggle")?.addEventListener("click", () => {
  setAuthMode(authMode === "login" ? "signup" : "login");
});
document.getElementById("accountModal")?.addEventListener("click", (event) => {
  if (event.target.id === "accountModal") closeAuthModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAuthModal();
});

supabase.auth.onAuthStateChange((_event, session) => {
  currentUser = session?.user ?? null;
  renderAuthState();
});

window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.signOutUser = signOutUser;

// Deep-link from the landing-page navigation.
if (window.location.hash === "#account") openAuthModal();
refreshAuthState();

// ==========================================
// TOAST
// ==========================================

let toastTimeout;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// ==========================================
// INITIALIZE
// ==========================================

renderCategoryOptions();
renderProducts();
renderCart();


// Keep existing inline HTML handlers working after switching to ES Modules.
window.addToCart = addToCart;
window.changeQuantity = changeQuantity;
window.removeItem = removeItem;
window.toggleCart = toggleCart;
window.copyOrder = copyOrder;
