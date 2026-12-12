import { getSupabase, formatRupiah } from "./supabase-client.js";

// ==========================================
// PRODUCT DATA
// ==========================================

console.log("Loaded script.js");

const categories = [
  { id: "core", name: "Core Server System" },
  { id: "world", name: "World & Configuration" },
  { id: "economy", name: "Economy System" },
  { id: "survival", name: "Survival & SMP" },
  { id: "pvp", name: "PvP & Combat" },
  { id: "minigames", name: "Minigames & Events" },
  { id: "cosmetic", name: "Cosmetic & Experience" },
  { id: "security", name: "Security & Management" },
  { id: "installation", name: "Plugin Installation" },
];

// Format: [nama, harga, kategori, deskripsi, satuanOpsional]
const products = [
  // CORE SERVER SYSTEM
  ["Rank Setup", 2000, "core", "Konfigurasi rank dan permission dasar.", "per rank"],
  ["Tab & Scoreboard", 1000, "core", "Tampilan tab dan scoreboard server."],
  ["Gacha / Crate", 2000, "core", "Setup sistem crate dan reward.", "per crate"],
  ["Quest System", 5000, "core", "Sistem quest untuk pemain."],
  ["Daily Rewards", 2000, "core", "Reward harian untuk pemain."],
  ["Land Claim", 2000, "core", "Sistem perlindungan wilayah."],
  ["Shop / Sell", 2000, "core", "Sistem jual beli item."],
  ["Shop Custom Price", 5000, "core", "Penyesuaian harga shop."],
  ["Leaderboard", 3000, "core", "Papan peringkat pemain."],
  ["Auction House", 3000, "core", "Sistem lelang item antar pemain."],
  ["Homes System", 1000, "core", "Sistem penyimpanan lokasi pemain."],
  ["Player Vaults", 2000, "core", "Penyimpanan tambahan pemain."],
  ["Backpack", 4000, "core", "Inventaris tambahan."],
  ["Death Chest", 3000, "core", "Penyimpanan item setelah pemain mati."],
  ["Playtime Rewards", 4000, "core", "Reward berdasarkan waktu bermain."],
  ["AFK Rewards", 2000, "core", "Reward untuk pemain AFK."],

  // WORLD & CONFIGURATION
  ["World / Map Setup", 2000, "world", "Pengaturan world dan map server."],
  ["Permission Setup", 2000, "world", "Pengaturan permission.", "per rank"],
  ["NPC Setup", 2000, "world", "Pembuatan dan konfigurasi NPC.", "per 2 NPC"],
  ["Custom GUI", 5000, "world", "Pembuatan menu GUI custom.", "per menu"],
  ["WorldGuard", 1000, "world", "Instalasi dan konfigurasi WorldGuard."],
  ["WorldEdit", 1000, "world", "Instalasi dan konfigurasi WorldEdit."],
  ["AuthMe", 2000, "world", "Sistem autentikasi pemain."],
  ["Multiverse", 3000, "world", "Pengaturan multi-world."],
  ["Server Selector", 2000, "world", "Menu pemilihan server."],
  ["Custom MOTD", 2000, "world", "Penyesuaian pesan server."],
  ["Maintenance Mode", 1000, "world", "Mode maintenance server."],

  // ECONOMY SYSTEM
  ["Token System", 2000, "economy", "Sistem mata uang token."],
  ["Token Shop", 2000, "economy", "Toko menggunakan token."],
  ["Token AFK Zone", 2000, "economy", "Area AFK untuk mendapatkan token."],
  ["Random Teleport", 1, "economy", "Sistem teleportasi acak."],
  ["RTP GUI", 1000, "economy", "Menu random teleport."],
  ["Clear Lag", 2000, "economy", "Pengaturan pembersihan entitas."],
  ["Kits Setup", 2000, "economy", "Pembuatan kit pemain.", "per rank"],
  ["Vote System", 2000, "economy", "Sistem voting server."],
  ["Custom Enchant", 3000, "economy", "Pembuatan enchant custom."],

  // SURVIVAL & SMP
  ["Player Warp", 2000, "survival", "Sistem warp milik pemain."],
  ["Team System", 2000, "survival", "Sistem tim pemain."],
  ["Skills Plugin", 2000, "survival", "Sistem skill pemain."],
  ["Bank System", 2000, "survival", "Sistem penyimpanan uang."],
  ["Trade System", 2000, "survival", "Sistem pertukaran item."],
  ["Jobs System", 2000, "survival", "Sistem pekerjaan pemain."],
  ["Smart Spawner", 2000, "survival", "Sistem smart spawner."],
  ["Pet System", 5000, "survival", "Sistem pet pemain."],

  // PVP & COMBAT
  ["Killstreak", 3000, "pvp", "Sistem reward kill beruntun."],
  ["Combat Tag", 3000, "pvp", "Sistem penanda saat combat."],
  ["K/D Statistics", 3000, "pvp", "Statistik kill dan death."],
  ["Bounty System", 3000, "pvp", "Sistem bounty pemain."],
  ["Duels System", 5000, "pvp", "Sistem duel antar pemain."],
  ["Arena Setup", 2000, "pvp", "Konfigurasi arena PvP."],
  ["PvP Toggle", 2000, "pvp", "Pengaturan PvP on/off."],
  ["Combat Log Protection", 1000, "pvp", "Perlindungan saat pemain keluar ketika combat."],
  ["Custom PvP Kits", 1000, "pvp", "Pembuatan kit PvP."],
  ["Elo / Ranking", 5000, "pvp", "Sistem peringkat berbasis Elo."],
  ["Death Effects", 5000, "pvp", "Efek ketika pemain mati."],

  // MINIGAMES & EVENTS
  ["Parkour System", 5000, "minigames", "Sistem parkour."],
  ["Event Scheduler", 5000, "minigames", "Penjadwalan event."],
  ["Event Rewards", 5000, "minigames", "Reward untuk peserta event."],
  ["Event Announcement", 3000, "minigames", "Pengumuman event."],
  ["Event Leaderboard", 5000, "minigames", "Papan peringkat event."],

  // COSMETIC & EXPERIENCE
  ["Cosmetic System", 3000, "cosmetic", "Sistem kosmetik pemain."],
  ["Join Effects", 2000, "cosmetic", "Efek ketika pemain bergabung."],
  ["Particle Effects", 2000, "cosmetic", "Efek partikel custom."],
  ["Chat Tags", 3000, "cosmetic", "Tag khusus pada chat."],
  ["Custom Prefix", 2000, "cosmetic", "Prefix custom pemain."],
  ["Custom Titles", 2000, "cosmetic", "Title custom."],

  // SECURITY & MANAGEMENT
  ["AntiCheat Standard", 3000, "security", "Konfigurasi anticheat standar."],
  ["Anti Bot Config", 2000, "security", "Konfigurasi perlindungan bot."],
  ["Anti VPN Config", 2000, "security", "Konfigurasi anti-VPN."],
  ["Anti Spam", 2000, "security", "Perlindungan spam chat."],
  ["Staff Mode", 2000, "security", "Mode khusus staff."],
  ["Playtime Tracker", 5000, "security", "Pelacakan waktu bermain."],
  ["Custom Join / Quit", 2000, "security", "Pesan join dan quit custom."],

  // PLUGIN INSTALLATION
  ["Floodgate", 1000, "installation", "Instalasi dan konfigurasi Floodgate."],
  ["Geyser", 2000, "installation", "Instalasi dan konfigurasi Geyser."],
  ["Essentials", 2000, "installation", "Instalasi Essentials."],
  ["EssentialsChat", 2000, "installation", "Instalasi EssentialsChat."],
  ["Skin Plugins", 5000, "installation", "Instalasi plugin skin."],
  ["ViaVersion", 2000, "installation", "Instalasi ViaVersion."],
  ["ViaBackwards", 2000, "installation", "Instalasi ViaBackwards."],
  ["PlaceholderAPI", 1000, "installation", "Instalasi PlaceholderAPI."],
  ["GSit", 3000, "installation", "Instalasi GSit."],
  ["MiniMOTD", 4000, "installation", "Instalasi MiniMOTD."],
];

// ==========================================
// SERVER PACKAGES
// ==========================================

const packages = {
  "paket-dasar": {
    name: "Survival Economy - Dasar",
    price: 12000,
    features: [
      "Home",
      "Land Claim",
      "Vault",
      "ShopGUI",
      "Essentials",
      "Geyser + Floodgate (Crossplay)",
      "MOTD",
      "RTP (Tanpa GUI)",
    ],
  },

  "paket-normal": {
    name: "Survival Economy - Normal",
    price: 25000,
    features: [
      "Semua fitur Paket Dasar",
      "TAB & Scoreboard",
      "Sistem Rank",
      "Universal Skin",
      "Multiverse",
      "Lobby Template + NPC",
      "AuthMe",
      "AntiCheat",
      "Basic Prefix",
      "RTP GUI",
      "Lag Fixer",
      "WorldEdit + WorldGuard",
    ],
  },

  "paket-komplit": {
    name: "Survival Economy - Komplit",
    price: 50000,
    features: [
      "Semua fitur Paket Normal",
      "Gacha",
      "Auction House",
      "GSit",
      "Backpack (Opsional)",
      "Leaderboard",
      "Custom Announcements",
      "Daily Rewards",
      "Vote System",
      "AFK Area + Rewards",
      "Player Warp",
      "Skills + Jobs",
      "PvP Arena",
      "Kit Berdasarkan Rank",
      "Maintenance Mode",
      "Playtime Rewards",
      "Token System + Shop",
      "Custom Enchant (Opsional)",
    ],
  },

  "paket-nomercy": {
    name: "Survival Economy - Nomercy",
    price: 100000,
    features: [
      "Semua fitur Paket Komplit",
      "Custom Plugin Request",
      "Custom Konfigurasi",
      "Request Fitur Tambahan",
      "Penyesuaian Sistem Server",
      "Diskusi Kebutuhan Server",
    ],
  },

  "anarchy-dasar": {
    name: "Survival Anarchy - Dasar",
    price: 12000,
    features: [
      "Essentials",
      "Home",
      "Geyser + Floodgate (Crossplay)",
      "MOTD",
      "RTP",
      "TAB",
      "PvP System",
      "Kill Message",
      "Combat Tag",
      "Spawn Protection",
      "Basic Permission",
    ],
  },

  "anarchy-normal": {
    name: "Survival Anarchy - Normal",
    price: 25000,
    features: [
      "Semua fitur Paket Dasar",
      "Sistem Rank",
      "Universal Skin",
      "Multiverse",
      "Lobby Template + NPC",
      "AuthMe",
      "AntiCheat",
      "Scoreboard",
      "Lag Fixer",
      "WorldEdit + WorldGuard",
      "Killstreak System",
      "Kill Counter",
      "Death Counter",
      "Combat Log Prevention",
      "Custom Death Message",
      "Bounty System",
    ],
  },

  "anarchy-komplit": {
    name: "Survival Anarchy - Komplit",
    price: 50000,
    features: [
      "Semua fitur Paket Normal",
      "Lifesteal SMP",
      "Heart Steal",
      "Heart Recipe",
      "Heart Limit",
      "Killstreak Rewards",
      "Kill Leaderboard",
      "PvP Arena",
      "Duels System",
      "KitPvP",
      "Random Kit",
      "Custom Enchant",
      "Gacha",
      "GSit",
      "Backpack (Opsional)",
      "Custom Announcements",
      "Daily Rewards",
      "Vote System",
      "AFK Rewards",
      "Maintenance Mode",
      "Playtime Rewards",
      "Combat Effects",
    ],
  },

  "anarchy-nomercy": {
    name: "Survival Anarchy - Nomercy",
    price: 100000,
    features: [
      "Semua fitur Paket Komplit",
      "Custom Lifesteal System",
      "Custom PvP Mechanics",
      "Custom Weapon System",
      "Custom Armor System",
      "Custom Boss",
      "Custom Event System",
      "War System",
      "Clan / Team System",
      "Custom Ability",
      "Custom Kill Rewards",
      "Custom Plugin Request",
      "Custom Configuration",
      "Request Fitur Tambahan",
    ],
  },
};

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("mainNav");

function setMobileNavOpen(open) {
  if (!menuButton || !mainNav) return;
  menuButton.setAttribute("aria-expanded", String(open));
  mainNav.classList.toggle("is-open", open);
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  setMobileNavOpen(!isOpen);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileNavOpen(false));
});

// ==========================================
// CATALOG
// ==========================================

let activeCategory = "all";
let cart = [];

try {
  const saved = JSON.parse(localStorage.getItem("egeria_cart") || "[]");
  if (Array.isArray(saved)) cart = saved;
} catch {
  cart = [];
}

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryTabs = document.getElementById("categoryTabs");

function getCategory(id) {
  return categories.find((category) => category.id === id);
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
      category: "Paket Server",
      features: selected.features,
    });
  }

  saveCart();
  showToast(`${selected.name} ditambahkan ke keranjang`);
}

function renderCategoryTabs() {
  if (!categoryTabs) return;

  categoryTabs.innerHTML = `
    <button
      class="category-tab active"
      type="button"
      data-category="all"
      aria-pressed="true"
    >Semua Layanan</button>
    ${categories
      .map(
        (category) => `
      <button
        class="category-tab"
        type="button"
        data-category="${category.id}"
        aria-pressed="false"
      >${category.name}</button>
    `,
      )
      .join("")}
  `;

  categoryTabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      updateActiveTabs();
      renderProducts();
    });
  });
}

function updateActiveTabs() {
  if (!categoryTabs) return;

  categoryTabs.querySelectorAll("button").forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function resetCatalogFilters() {
  activeCategory = "all";
  if (searchInput) searchInput.value = "";
  updateActiveTabs();
  renderProducts();
}

function renderProducts() {
  if (!productGrid || !searchInput) return;

  const keyword = searchInput.value.toLowerCase().trim();

  const filtered = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product[2] === activeCategory;
    const matchesSearch = product.join(" ").toLowerCase().includes(keyword);
    return matchesCategory && matchesSearch;
  });

  const resultCount = document.getElementById("resultCount");

  if (resultCount) {
    resultCount.textContent = `${filtered.length} layanan ditampilkan`;
  }

  if (!filtered.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <h3>Tidak ada layanan yang cocok.</h3>
        <p>Ubah kata kunci pencarian atau tampilkan kembali semua kategori layanan.</p>
        <button class="btn btn-secondary" type="button" onclick="resetCatalogFilters()">
          Tampilkan Semua Layanan
        </button>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map((product) => {
      const category = getCategory(product[2]);
      const originalIndex = products.indexOf(product);
      const code = String(originalIndex + 1).padStart(2, "0");

      return `
        <article class="product-card">
          <div class="product-top">
            <span class="product-category">${category ? category.name : product[2]}</span>
            <span class="product-code">#${code}</span>
          </div>

          <h3>${product[0]}</h3>
          <p>${product[3]}</p>

          <div class="product-bottom">
            <div class="product-price">
              ${formatRupiah(product[1])}
              ${product[4] ? `<small>/ ${product[4].replace("per ", "")}</small>` : ""}
            </div>
            <button
              class="add-button"
              type="button"
              aria-label="Tambah ${product[0]} ke keranjang"
              onclick="addToCart(${originalIndex})"
            >+</button>
          </div>
        </article>
      `;
    })
    .join("");
}

searchInput?.addEventListener("input", renderProducts);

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
    existing.quantity = Number(existing.quantity || 0) + 1;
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

  cart[index].quantity = Number(cart[index].quantity || 0) + amount;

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
  const count = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0,
  );

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0,
  );

  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutButton = document.getElementById("checkoutButton");
  const cartItems = document.getElementById("cartItems");

  if (cartCount) cartCount.textContent = count;
  if (cartTotal) cartTotal.textContent = formatRupiah(total);
  if (checkoutButton) checkoutButton.disabled = !cart.length;
  if (!cartItems) return;

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <h3>Keranjang masih kosong</h3>
        <p>Pilih paket server atau layanan satuan untuk mulai memesan.</p>
        <button class="btn btn-secondary" type="button" onclick="goToServices()">
          Lihat Layanan
        </button>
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
          <div class="cart-item-price">${formatRupiah(item.price)} / item</div>
          ${item.features ? `<details class="cart-package-details"><summary>Lihat isi paket</summary><p>${item.features.join(", ")}</p></details>` : ""}
          <div class="quantity">
            <button type="button" aria-label="Kurangi jumlah ${item.name}" onclick="changeQuantity(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button type="button" aria-label="Tambah jumlah ${item.name}" onclick="changeQuantity(${index}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" onclick="removeItem(${index})">Hapus</button>
      </div>
    `,
    )
    .join("");
}

function toggleCart(open) {
  const overlay = document.getElementById("overlay");
  const drawer = document.getElementById("cartDrawer");

  if (!overlay || !drawer) return;

  overlay.classList.toggle("show", open);
  drawer.classList.toggle("show", open);
  drawer.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";

  if (open) {
    drawer.querySelector(".close-cart")?.focus();
  }
}

function goToServices() {
  toggleCart(false);
  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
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
    history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#account`,
    );
  }

  refreshAuthState();
  modal.querySelector(".account-close")?.focus();
}

function closeAuthModal() {
  const modal = document.getElementById("accountModal");
  if (!modal) return;

  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (window.location.hash === "#account") {
    history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }
}

function setAuthFeedback(message, isError = false) {
  const feedback = document.getElementById("authFeedback");
  if (!feedback) return;

  feedback.classList.remove("is-error", "is-success");

  if (!message) {
    feedback.textContent = "";
    return;
  }

  feedback.classList.add(isError ? "is-error" : "is-success");
  feedback.textContent = `${isError ? "Gagal: " : "Berhasil: "}${message}`;
}

function setAuthMode(mode) {
  authMode = mode;
  const isLogin = mode === "login";

  document
    .getElementById("authTitle")
    ?.replaceChildren(
      document.createTextNode(isLogin ? "Masuk " : "Daftar "),
      Object.assign(document.createElement("span"), { textContent: "." }),
    );

  document.getElementById("authDescription").textContent = isLogin
    ? "Masuk untuk menyimpan dan melihat riwayat pesananmu."
    : "Daftar menggunakan email untuk mulai menyimpan riwayat pesanan.";

  document.getElementById("authSubmit").textContent = isLogin
    ? "Masuk"
    : "Daftar";

  document.getElementById("authSwitchText").textContent = isLogin
    ? "Belum punya akun?"
    : "Sudah punya akun?";

  document.getElementById("authModeToggle").textContent = isLogin
    ? "Daftar"
    : "Masuk";

  document.getElementById("authPassword").autocomplete = isLogin
    ? "current-password"
    : "new-password";

  setAuthFeedback("");
}

async function refreshAuthState() {
  try {
    const supabase = await getSupabase();
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      setAuthFeedback(error.message, true);
      return;
    }

    currentUser = data.session?.user ?? null;
    renderAuthState();
  } catch {
    setAuthFeedback("Layanan akun belum tersedia saat ini.", true);
  }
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
      ? currentUser.email?.split("@")[0] || "Akun"
      : "Masuk";
  }

  if (currentUser) {
    document.getElementById("authUserEmail").textContent =
      currentUser.email || "";

    loadOrderHistory();
  }
}

async function submitAuthForm(event) {
  event.preventDefault();

  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const submit = document.getElementById("authSubmit");

  submit.disabled = true;
  submit.textContent =
    authMode === "login" ? "Memproses..." : "Mendaftarkan...";

  try {
    const supabase = await getSupabase();

    if (authMode === "login") {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      currentUser = data.user;
      renderAuthState();
      setAuthFeedback("Kamu sudah masuk.");
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });

      if (error) throw error;

      if (data.session) {
        currentUser = data.user;
        renderAuthState();
        setAuthFeedback("Akun berhasil dibuat dan langsung aktif.");
      } else {
        setAuthFeedback(
          "Pendaftaran berhasil. Periksa email untuk verifikasi sebelum masuk.",
        );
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
  try {
    const supabase = await getSupabase();
    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthFeedback(error.message, true);
      return;
    }

    currentUser = null;
    renderAuthState();
    setAuthMode("login");
    setAuthFeedback("Kamu sudah keluar.");
  } catch {
    setAuthFeedback("Gagal keluar. Coba lagi nanti.", true);
  }
}

async function loadOrderHistory() {
  const history = document.getElementById("orderHistory");
  if (!history || !currentUser) return;

  history.innerHTML = '<p class="account-muted">Memuat riwayat pesanan...</p>';

  try {
    const supabase = await getSupabase();

    const { data, error } = await supabase
      .from("orders")
      .select("id, items, total, status, created_at")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) {
      history.innerHTML =
        '<p class="account-muted">Gagal memuat riwayat pesanan. Muat ulang halaman atau coba lagi nanti.</p>';
      return;
    }

    if (!data.length) {
      history.innerHTML =
        '<p class="account-muted">Belum ada pesanan tersimpan di akun ini.</p>';
      return;
    }

    history.innerHTML = data
      .map((order) => {
        const date = new Date(order.created_at).toLocaleString("id-ID", {
          dateStyle: "medium",
          timeStyle: "short",
        });

        const count = Array.isArray(order.items)
          ? order.items.reduce(
              (sum, item) => sum + Number(item.quantity || 0),
              0,
            )
          : 0;

        return `<div class="order-history-item">
          <strong>${formatRupiah(order.total)} · ${count} item</strong>
          <span>${date} · ${order.status}</span>
        </div>`;
      })
      .join("");
  } catch {
    history.innerHTML =
      '<p class="account-muted">Gagal memuat riwayat pesanan. Muat ulang halaman atau coba lagi nanti.</p>';
  }
}

document.getElementById("authForm")?.addEventListener("submit", submitAuthForm);

document.getElementById("authModeToggle")?.addEventListener("click", () => {
  setAuthMode(authMode === "login" ? "signup" : "login");
});

document
  .getElementById("accountModal")
  ?.addEventListener("click", (event) => {
    if (event.target.id === "accountModal") closeAuthModal();
  });

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const modal = document.getElementById("accountModal");

  if (modal?.classList.contains("show")) {
    closeAuthModal();
    document.getElementById("accountButton")?.focus();
    return;
  }

  const drawer = document.getElementById("cartDrawer");

  if (drawer?.classList.contains("show")) {
    toggleCart(false);
    document.querySelector(".cart-button")?.focus();
    return;
  }

  if (mainNav?.classList.contains("is-open")) {
    setMobileNavOpen(false);
    menuButton?.focus();
  }
});

getSupabase()
  .then((supabase) => {
    supabase.auth.onAuthStateChange((_event, session) => {
      currentUser = session?.user ?? null;
      renderAuthState();
    });
  })
  .catch(() => {});

// ==========================================
// TOAST
// ==========================================

let toastTimeout;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

// ==========================================
// INITIALIZE
// ==========================================

renderCategoryTabs();
renderProducts();
renderCart();

if (window.location.hash === "#account") openAuthModal();

refreshAuthState();

window.addPackageToCart = addPackageToCart;
window.addToCart = addToCart;
window.changeQuantity = changeQuantity;
window.removeItem = removeItem;
window.toggleCart = toggleCart;
window.goToServices = goToServices;
window.resetCatalogFilters = resetCatalogFilters;
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.signOutUser = signOutUser;