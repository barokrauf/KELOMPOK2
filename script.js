"use strict";

const STORAGE_KEYS = {
    campaigns: "jk_campaigns_v5",
    transactions: "jk_transactions_v5",
    withdrawals: "jk_withdrawals_v5",
    users: "jk_users_v5",
    currentUser: "jk_current_user_v5",
    theme: "jk_theme"
};

const VALID_PAGES = ["beranda", "kampanye", "transparansi", "buat-kampanye", "akun"];

const ALL_CATEGORIES = [
    "Pendidikan",
    "Kesehatan",
    "Lingkungan",
    "Bencana Alam",
    "Keagamaan & Rumah Ibadah",
    "Hewan & Satwa",
    "Pemberdayaan UMKM",
    "Sosial & Kemanusiaan",
    "Infrastruktur Warga"
];

const CATEGORY_ICONS = {
    "Pendidikan": "fa-book-open",
    "Kesehatan": "fa-heart-pulse",
    "Lingkungan": "fa-leaf",
    "Bencana Alam": "fa-house-flood-water",
    "Keagamaan & Rumah Ibadah": "fa-mosque",
    "Hewan & Satwa": "fa-paw",
    "Pemberdayaan UMKM": "fa-store",
    "Sosial & Kemanusiaan": "fa-hands-holding-child",
    "Infrastruktur Warga": "fa-bridge-water"
};

const defaultUsers = [
    {
        name: "M. Rizqi Mubaroq Rauf",
        email: "rizqi@jejakkebaikan.id",
        phone: "081244556677",
        password: "123456",
        bank: "Bank BRI",
        accountNum: "002101008899123"
    }
];

const defaultCampaigns = [
    {
        id: 1,
        title: "Pengadaan Buku & Pojok Baca Desa Tunas",
        category: "Pendidikan",
        organizer: "Komunitas Literasi Muda",
        ownerEmail: "rizqi@jejakkebaikan.id",
        target: 10000000,
        collected: 7250000,
        withdrawn: 4500000,
        daysLeft: 14,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
        desc: "Menghadirkan 300 buku bacaan ramah anak dan rak kayu agar ruang belajar warga desa makin hidup.",
        isCustom: false
    },
    {
        id: 2,
        title: "Layanan Kesehatan Keliling & Obat Gratis Lansia",
        category: "Kesehatan",
        organizer: "Klinik Relawan Sehat",
        ownerEmail: "rizqi@jejakkebaikan.id",
        target: 12000000,
        collected: 8900000,
        withdrawn: 5000000,
        daysLeft: 11,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
        desc: "Pemeriksaan tekanan darah, gula darah, dan paket obat dasar gratis untuk 150 warga lansia di pelosok.",
        isCustom: false
    },
    {
        id: 3,
        title: "Bantuan Air Bersih & Filter Sumur Warga",
        category: "Lingkungan",
        organizer: "Relawan Hijau Bersama",
        ownerEmail: "rizqi@jejakkebaikan.id",
        target: 15000000,
        collected: 11500000,
        withdrawn: 8000000,
        daysLeft: 9,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
        desc: "Memasang 3 unit penyaring air bersih untuk 120 keluarga yang sumber airnya mulai keruh saat kemarau.",
        isCustom: false
    },
    {
        id: 4,
        title: "Dapur Umum & Logistik Korban Banjir Bandang",
        category: "Bencana Alam",
        organizer: "Posko Siaga Warga",
        ownerEmail: "posko@jejakkebaikan.id",
        target: 20000000,
        collected: 14800000,
        withdrawn: 10000000,
        daysLeft: 5,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
        desc: "Menyiapkan makanan hangat harian, selimut, dan obat-obatan darurat bagi warga mengungsi.",
        isCustom: false
    },
    {
        id: 5,
        title: "Renovasi Tempat Wudhu & Karpet Mushola Al-Ikhlas",
        category: "Keagamaan & Rumah Ibadah",
        organizer: "Takmir Muda Al-Ikhlas",
        ownerEmail: "takmir@jejakkebaikan.id",
        target: 8500000,
        collected: 6400000,
        withdrawn: 3000000,
        daysLeft: 16,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1564769662533-4f84a877da0f?auto=format&fit=crop&w=900&q=80",
        desc: "Perbaikan keran air, lantai anti-slip tempat wudhu, dan penggantian karpet sholat warga kampung.",
        isCustom: false
    },
    {
        id: 6,
        title: "Pakan & Sterilisasi Kucing Jalanan Terlantar",
        category: "Hewan & Satwa",
        organizer: "Rumah Singgah Satwa Kita",
        ownerEmail: "satwa@jejakkebaikan.id",
        target: 6000000,
        collected: 4350000,
        withdrawn: 2500000,
        daysLeft: 12,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
        desc: "Penyediaan pakan harian, vaksinasi dasar, dan sterilisasi 40 ekor kucing liar di area pasar.",
        isCustom: false
    },
    {
        id: 7,
        title: "Modal Gerobak & Bahan Baku Ibu Rumah Tangga",
        category: "Pemberdayaan UMKM",
        organizer: "Koperasi Mandiri Sejahtera",
        ownerEmail: "umkm@jejakkebaikan.id",
        target: 14000000,
        collected: 9800000,
        withdrawn: 6000000,
        daysLeft: 18,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80",
        desc: "Mendukung 10 ibu pelaku usaha kue dan jajanan pasar dengan gerobak jualan serta modal bahan baku awal.",
        isCustom: false
    },
    {
        id: 8,
        title: "Paket Sembako & Perlengkapan Sekolah Anak Yatim",
        category: "Sosial & Kemanusiaan",
        organizer: "Sahabat Berbagi Nusantara",
        ownerEmail: "sahabat@jejakkebaikan.id",
        target: 11000000,
        collected: 8250000,
        withdrawn: 4000000,
        daysLeft: 8,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
        desc: "Menyalurkan 80 paket sembako bulanan, seragam sekolah, dan tas belajar bagi anak-anak panti asuhan.",
        isCustom: false
    },
    {
        id: 9,
        title: "Perbaikan Jembatan Kayu Penghubung Dusun",
        category: "Infrastruktur Warga",
        organizer: "Karang Taruna Karya Bakti",
        ownerEmail: "karangtaruna@jejakkebaikan.id",
        target: 18000000,
        collected: 12900000,
        withdrawn: 7500000,
        daysLeft: 10,
        verified: true,
        coverUrl: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=80",
        desc: "Penggantian papan kayu lapuk dan tiang pengaman jembatan sepanjang 18 meter yang dipakai anak sekolah.",
        isCustom: false
    }
];

const defaultTransactions = [
    {
        code: "JK-804112",
        date: "05 Des 2026",
        donor: "Siti Nur Haliza",
        campaign: "Pengadaan Buku & Pojok Baca Desa Tunas",
        amount: 500000,
        note: "Semoga jadi jendela baca buat anak-anak."
    },
    {
        code: "JK-804115",
        date: "06 Des 2026",
        donor: "Selfira Anggraini",
        campaign: "Layanan Kesehatan Keliling & Obat Gratis Lansia",
        amount: 600000,
        note: "Semoga para orang tua selalu diberi kesehatan."
    },
    {
        code: "JK-804119",
        date: "07 Des 2026",
        donor: "Hamba Allah",
        campaign: "Bantuan Air Bersih & Filter Sumur Warga",
        amount: 1250000,
        note: "Sehat selalu untuk teman-teman relawan."
    },
    {
        code: "JK-804125",
        date: "08 Des 2026",
        donor: "Noviani Resya",
        campaign: "Dapur Umum & Logistik Korban Banjir Bandang",
        amount: 750000,
        note: "Semoga lekas pulih dan diberi ketabahan."
    },
    {
        code: "JK-804131",
        date: "10 Des 2026",
        donor: "Risna K. Haruna",
        campaign: "Modal Gerobak & Bahan Baku Ibu Rumah Tangga",
        amount: 1000000,
        note: "Semoga usahanya laris dan membawa berkah."
    },
    {
        code: "JK-804138",
        date: "11 Des 2026",
        donor: "M. Rizqi Mubaroq",
        campaign: "Perbaikan Jembatan Kayu Penghubung Dusun",
        amount: 850000,
        note: "Agar akses anak-anak ke sekolah lebih aman."
    }
];

const defaultWithdrawals = [
    {
        date: "06 Des 2026",
        organizer: "Komunitas Literasi Muda",
        campaign: "Pengadaan Buku & Pojok Baca Desa Tunas",
        destination: "Bank BRI - 002101008899123",
        amount: 4500000,
        purpose: "Belanja 180 buku cerita anak dan 2 rak kayu tahap pertama.",
        proofStatus: "Tersalurkan",
        proofNote: "Nota toko buku & dokumentasi rak terpasang di balai baca."
    },
    {
        date: "08 Des 2026",
        organizer: "Relawan Hijau Bersama",
        campaign: "Bantuan Air Bersih & Filter Sumur Warga",
        destination: "Bank BRI - 002101008899123",
        amount: 8000000,
        purpose: "Pembelian 2 tabung filtrasi air dan selang distribusi warga.",
        proofStatus: "Menunggu Bukti",
        proofNote: "Dalam proses pemasangan pipa ke titik sumur warga."
    },
    {
        date: "10 Des 2026",
        organizer: "Klinik Relawan Sehat",
        campaign: "Layanan Kesehatan Keliling & Obat Gratis Lansia",
        destination: "Bank BRI - 002101008899123",
        amount: 5000000,
        purpose: "Pengadaan alat cek gula darah, tensimeter, dan paket vitamin lansia.",
        proofStatus: "Tersalurkan",
        proofNote: "Faktur apotek & foto kegiatan pemeriksaan warga dusun."
    }
];

function cloneData(data) {
    return JSON.parse(JSON.stringify(data));
}

function loadStorageArray(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return cloneData(fallback);
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : cloneData(fallback);
    } catch (_) {
        return cloneData(fallback);
    }
}

function loadCurrentUser() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
        return raw ? JSON.parse(raw) : null;
    } catch (_) {
        return null;
    }
}

let users = loadStorageArray(STORAGE_KEYS.users, defaultUsers);
let currentUser = loadCurrentUser();
let campaigns = loadStorageArray(STORAGE_KEYS.campaigns, defaultCampaigns);
let transactions = loadStorageArray(STORAGE_KEYS.transactions, defaultTransactions);
let withdrawals = loadStorageArray(STORAGE_KEYS.withdrawals, defaultWithdrawals);

let activeStatusChip = "all";
let latestReceiptText = "";
let lastHeroAnimatedKey = "";

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
        localStorage.setItem(STORAGE_KEYS.campaigns, JSON.stringify(campaigns));
        localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
        localStorage.setItem(STORAGE_KEYS.withdrawals, JSON.stringify(withdrawals));
        if (currentUser) {
            localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
        } else {
            localStorage.removeItem(STORAGE_KEYS.currentUser);
        }
    } catch (_) {
        showToast("Penyimpanan lokal penuh atau tidak tersedia.");
    }
}

function formatRupiah(num) {
    const safeNum = Number.isFinite(Number(num)) ? Number(num) : 0;
    return "Rp " + safeNum.toLocaleString("id-ID");
}

function formatShortRupiah(num) {
    const val = Number(num) || 0;
    if (val >= 1000000) return `${Math.round((val / 1000000) * 10) / 10}jt`;
    if (val >= 1000) return `${Math.round(val / 1000)}rb`;
    return String(val);
}

function escapeHTML(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function isSafeHttpUrl(url) {
    return /^https?:\/\//i.test(String(url || "").trim());
}

function getInitials(name) {
    const parts = String(name || "JK").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getTodayFormatted() {
    return new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function generateReceiptCode() {
    return "JK-" + String(Math.floor(100000 + Math.random() * 899999));
}

function animateCounter(el, targetValue, formatter, duration = 700) {
    if (!el) return;
    const startValue = 0;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startValue + (targetValue - startValue) * eased);
        el.textContent = formatter(current);
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = formatter(targetValue);
        }
    }

    requestAnimationFrame(step);
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(8px)";
        toast.style.transition = "all 0.2s ease";
        setTimeout(() => toast.remove(), 220);
    }, 3500);
}

function closeDialog(modal) {
    if (!modal) return;
    if (typeof modal.close === "function") {
        modal.close();
    } else {
        modal.removeAttribute("open");
    }
}

function openDialog(modal) {
    if (!modal) return;
    if (typeof modal.showModal === "function") {
        modal.showModal();
    } else {
        modal.setAttribute("open", "");
    }
}

/* Navigasi SPA */
function switchPage(pageId, updateHash = true) {
    const targetPage = VALID_PAGES.includes(pageId) ? pageId : "beranda";

    document.querySelectorAll(".page-view").forEach((view) => {
        view.classList.toggle("active", view.id === "page-" + targetPage);
    });

    document.querySelectorAll(".nav-links .nav-trigger").forEach((link) => {
        link.classList.toggle("active", link.dataset.page === targetPage);
    });

    const navLinks = document.getElementById("navLinks");
    const menuToggle = document.getElementById("menuToggle");
    if (navLinks) navLinks.classList.remove("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");

    if (updateHash && window.location.hash !== "#" + targetPage) {
        history.replaceState(null, "", "#" + targetPage);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    refreshAllViews();
}

function initNavigation() {
    document.querySelectorAll(".nav-trigger").forEach((el) => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            const targetPage = el.dataset.page;
            if (targetPage) switchPage(targetPage);
        });
    });

    window.addEventListener("hashchange", () => {
        const hashPage = window.location.hash.replace(/^#/, "");
        switchPage(hashPage, false);
    });
}

/* Tema, Menu Mobile, & Toggle Password */
function initUI() {
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const applyTheme = (isDark) => {
        document.body.classList.toggle("dark-mode", isDark);
        if (themeToggle) {
            themeToggle.innerHTML = isDark
                ? '<i class="fa-solid fa-sun"></i>'
                : '<i class="fa-solid fa-moon"></i>';
            themeToggle.setAttribute("aria-pressed", String(isDark));
        }
    };

    try {
        applyTheme(localStorage.getItem(STORAGE_KEYS.theme) === "dark");
    } catch (_) {
        applyTheme(false);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextDark = !document.body.classList.contains("dark-mode");
            try {
                localStorage.setItem(STORAGE_KEYS.theme, nextDark ? "dark" : "light");
            } catch (_) {}
            applyTheme(nextDark);
            if (document.getElementById("page-transparansi")?.classList.contains("active")) {
                renderCategoryChart();
            }
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    document.querySelectorAll(".eye-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const input = document.getElementById(btn.dataset.target);
            if (!input) return;
            const isPass = input.type === "password";
            input.type = isPass ? "text" : "password";
            btn.innerHTML = isPass
                ? '<i class="fa-solid fa-eye-slash"></i>'
                : '<i class="fa-solid fa-eye"></i>';
        });
    });
}

/* Kartu Kampanye */
function getDonorCountForCampaign(title) {
    return transactions.filter((t) => t.campaign === title).length;
}

function createCampaignCard(camp) {
    const target = Math.max(1, Number(camp.target) || 1);
    const collected = Math.max(0, Number(camp.collected) || 0);
    const percent = Math.min(100, Math.round((collected / target) * 100));
    const daysLeft = Math.max(1, Number(camp.daysLeft) || 14);
    const isUrgent = daysLeft <= 7;
    const catIcon = CATEGORY_ICONS[camp.category] || "fa-hand-holding-heart";
    const isOwner = currentUser && camp.ownerEmail === currentUser.email;
    const donorCount = getDonorCountForCampaign(camp.title);
    const coverSrc = isSafeHttpUrl(camp.coverUrl) ? escapeHTML(camp.coverUrl) : "";

    const article = document.createElement("article");
    article.className = "campaign-card";
    article.innerHTML = `
        <div>
            <div class="camp-cover-wrap ${coverSrc ? "" : "is-broken"}" data-cat="${escapeHTML(camp.category)}">
                ${coverSrc ? `<img class="camp-cover-img" src="${coverSrc}" alt="Sampul ${escapeHTML(camp.title)}">` : ""}
                <div class="camp-cover-fallback"><i class="fa-solid ${catIcon}"></i></div>
                <div class="camp-cover-overlay">
                    <span class="camp-cat"><i class="fa-solid ${catIcon}"></i> ${escapeHTML(camp.category)}</span>
                    <span class="camp-verified"><i class="fa-solid fa-circle-check"></i> Terpantau</span>
                </div>
            </div>
            <div class="camp-body">
                <div>
                    <h3>${escapeHTML(camp.title)}</h3>
                    <p class="camp-desc">${escapeHTML(camp.desc)}</p>
                    <div class="camp-meta-row">
                        <span class="camp-meta-pill"><i class="fa-solid fa-users text-primary"></i> ${donorCount} Donasi Tercatat</span>
                        <span class="camp-meta-pill ${isUrgent ? "is-urgent" : ""}"><i class="fa-regular fa-clock"></i> Sisa ${daysLeft} Hari</span>
                    </div>
                </div>
                <div>
                    <div class="camp-organizer-box">
                        <span class="camp-organizer-main"><i class="fa-solid fa-user-group"></i> <strong>${escapeHTML(camp.organizer)}</strong></span>
                        <span class="verified-mini-badge"><i class="fa-solid fa-shield-check"></i> Terverifikasi</span>
                    </div>
                    <div class="progress-bar" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-fill" style="width: ${percent}%"></div>
                    </div>
                    <div class="camp-funding-grid">
                        <div>
                            <span class="camp-funding-label">Terkumpul dari target ${formatRupiah(target)}</span>
                            <span class="camp-funding-amount">${formatRupiah(collected)}</span>
                        </div>
                        <span class="camp-percent-pill">${percent}%</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn btn-primary btn-donate-main donate-btn">
                            <i class="fa-solid fa-hand-holding-heart"></i> Menyumbang
                        </button>
                        <button type="button" class="btn btn-outline detail-btn" title="Detail Lengkap & Riwayat">
                            <i class="fa-solid fa-circle-info"></i> Detail
                        </button>
                        ${isOwner && camp.isCustom ? `<button type="button" class="btn btn-danger delete-camp-btn" title="Hapus Program" aria-label="Hapus Program"><i class="fa-solid fa-trash-can"></i></button>` : ""}
                    </div>
                </div>
            </div>
        </div>
    `;

    const coverImg = article.querySelector(".camp-cover-img");
    const coverWrap = article.querySelector(".camp-cover-wrap");
    if (coverImg && coverWrap) {
        coverImg.addEventListener("error", () => {
            coverWrap.classList.add("is-broken");
        });
    }

    article.querySelector(".donate-btn")?.addEventListener("click", () => openDonateModal(camp.id));
    article.querySelector(".detail-btn")?.addEventListener("click", () => openCampaignDetailModal(camp.id));
    article.querySelector(".delete-camp-btn")?.addEventListener("click", () => deleteCampaign(camp.id));

    return article;
}

function renderHome() {
    const featuredContainer = document.getElementById("featuredCampaigns");
    if (!featuredContainer) return;

    const totalDana = campaigns.reduce((sum, item) => sum + Number(item.collected || 0), 0);
    const totalCair = campaigns.reduce((sum, item) => sum + Number(item.withdrawn || 0), 0);
    const animKey = `${totalDana}-${totalCair}-${campaigns.length}`;

    const danaEl = document.getElementById("totalDanaHero");
    const cairEl = document.getElementById("totalCairHero");
    const kampEl = document.getElementById("totalKampanyeHero");

    if (animKey !== lastHeroAnimatedKey) {
        lastHeroAnimatedKey = animKey;
        animateCounter(danaEl, totalDana, formatRupiah, 700);
        animateCounter(cairEl, totalCair, formatRupiah, 700);
        animateCounter(kampEl, campaigns.length, (n) => `${n} Program`, 550);
    } else {
        if (danaEl) danaEl.textContent = formatRupiah(totalDana);
        if (cairEl) cairEl.textContent = formatRupiah(totalCair);
        if (kampEl) kampEl.textContent = `${campaigns.length} Program`;
    }

    featuredContainer.innerHTML = "";
    campaigns.slice(0, 3).forEach((camp) => featuredContainer.appendChild(createCampaignCard(camp)));
}

function updateCampaignList() {
    const listContainer = document.getElementById("allCampaignsList");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortSelect = document.getElementById("sortCampaignSelect");
    if (!listContainer || !searchInput || !categoryFilter) return;

    const keyword = searchInput.value.toLowerCase().trim();
    const selectedCat = categoryFilter.value;
    const sortMode = sortSelect ? sortSelect.value : "default";

    let filtered = campaigns.filter((c) => {
        const matchText =
            String(c.title || "").toLowerCase().includes(keyword) ||
            String(c.organizer || "").toLowerCase().includes(keyword) ||
            String(c.desc || "").toLowerCase().includes(keyword);
        const matchCat = selectedCat === "Semua" || c.category === selectedCat;

        const pct = (Number(c.collected || 0) / Math.max(1, Number(c.target || 1))) * 100;
        const days = Number(c.daysLeft || 14);
        const matchChip =
            activeStatusChip === "all" ||
            (activeStatusChip === "nearly" && pct >= 70) ||
            (activeStatusChip === "urgent" && days <= 10);

        return matchText && matchCat && matchChip;
    });

    if (sortMode === "collected-desc") {
        filtered = [...filtered].sort((a, b) => Number(b.collected || 0) - Number(a.collected || 0));
    } else if (sortMode === "progress-desc") {
        filtered = [...filtered].sort((a, b) => {
            const pA = Number(a.collected || 0) / Math.max(1, Number(a.target || 1));
            const pB = Number(b.collected || 0) / Math.max(1, Number(b.target || 1));
            return pB - pA;
        });
    } else if (sortMode === "deadline-asc") {
        filtered = [...filtered].sort((a, b) => Number(a.daysLeft || 14) - Number(b.daysLeft || 14));
    }

    listContainer.innerHTML = "";
    if (filtered.length === 0) {
        listContainer.innerHTML = `<div class="empty-state"><p>Belum ada program yang pas dengan filter atau pencarian tersebut. Coba kombinasi lain ya.</p></div>`;
        return;
    }

    filtered.forEach((camp) => listContainer.appendChild(createCampaignCard(camp)));
}

function initCampaignFilters() {
    document.getElementById("searchInput")?.addEventListener("input", updateCampaignList);
    document.getElementById("categoryFilter")?.addEventListener("change", updateCampaignList);
    document.getElementById("sortCampaignSelect")?.addEventListener("change", updateCampaignList);

    document.querySelectorAll("#quickStatusChips .filter-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
            activeStatusChip = chip.dataset.status || "all";
            document.querySelectorAll("#quickStatusChips .filter-chip").forEach((c) => {
                c.classList.toggle("is-active", c === chip);
            });
            updateCampaignList();
        });
    });
}

function deleteCampaign(id) {
    if (confirm("Yakin ingin menghapus program ini dari daftar?")) {
        campaigns = campaigns.filter((c) => c.id !== id);
        saveData();
        refreshAllViews();
        showToast("Program berhasil dihapus.");
    }
}

/* Modal Detail Kampanye */
function openCampaignDetailModal(campId) {
    const modal = document.getElementById("campaignDetailModal");
    const bodyEl = document.getElementById("detailModalBody");
    const camp = campaigns.find((c) => c.id === campId);
    if (!modal || !bodyEl || !camp) return;

    const campDonors = transactions.filter((t) => t.campaign === camp.title);
    const campWithdrawals = withdrawals.filter((w) => w.campaign === camp.title);
    const target = Math.max(1, Number(camp.target) || 1);
    const collected = Math.max(0, Number(camp.collected) || 0);
    const withdrawn = Math.max(0, Number(camp.withdrawn) || 0);
    const available = Math.max(0, collected - withdrawn);
    const pct = Math.min(100, Math.round((collected / target) * 100));

    document.getElementById("detailModalTitle").innerHTML = `<i class="fa-solid fa-circle-info text-primary"></i> ${escapeHTML(camp.title)}`;

    const donorsHtml = campDonors.length > 0
        ? campDonors.map((d) => `
            <div class="detail-sub-item">
                <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                    <strong>${escapeHTML(d.donor)}</strong>
                    <span class="amount-badge">${formatRupiah(d.amount)}</span>
                </div>
                <div class="stat-label" style="margin-top:4px;">${escapeHTML(d.date)} • <span class="code-pill" style="margin-top:0;">${escapeHTML(d.code || "JK-TERCATAT")}</span></div>
                <p class="note-quote" style="margin-top:4px;">"${escapeHTML(d.note)}"</p>
            </div>
        `).join("")
        : `<div class="detail-sub-item"><span class="stat-label">Belum ada donasi yang tercatat untuk program ini.</span></div>`;

    const wdHtml = campWithdrawals.length > 0
        ? campWithdrawals.map((w) => {
            const isDone = w.proofStatus === "Tersalurkan";
            return `
                <div class="detail-sub-item">
                    <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                        <strong>${formatRupiah(w.amount)}</strong>
                        <span class="status-pill ${isDone ? "is-done" : "is-pending"}">${escapeHTML(w.proofStatus || "Menunggu Bukti")}</span>
                    </div>
                    <div class="stat-label" style="margin-top:4px;">${escapeHTML(w.date)} • ${escapeHTML(w.destination)}</div>
                    <p style="margin-top:6px;">${escapeHTML(w.purpose)}</p>
                    <p class="stat-label" style="margin-top:4px;"><strong>Bukti:</strong> ${escapeHTML(w.proofNote || "Belum ada catatan bukti.")}</p>
                </div>
            `;
        }).join("")
        : `<div class="detail-sub-item"><span class="stat-label">Belum ada pencairan dana pada program ini.</span></div>`;

    const safeCover = isSafeHttpUrl(camp.coverUrl) ? escapeHTML(camp.coverUrl) : "";

    bodyEl.innerHTML = `
        ${safeCover ? `<img src="${safeCover}" alt="${escapeHTML(camp.title)}" class="detail-hero-img" onerror="this.style.display='none'">` : ""}
        <div class="camp-organizer-box" style="margin-bottom:12px;">
            <span class="camp-organizer-main"><i class="fa-solid fa-user-group"></i> Koordinator: <strong>${escapeHTML(camp.organizer)}</strong></span>
            <span class="verified-mini-badge"><i class="fa-solid fa-shield-check"></i> Identitas & Rekening Terverifikasi</span>
        </div>
        <p style="margin-bottom:14px;">${escapeHTML(camp.desc)}</p>
        <div class="progress-bar" style="margin-bottom:12px;">
            <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="wallet-breakdown" style="margin-bottom:16px;">
            <div><span>Terkumpul (${pct}%)</span><strong>${formatRupiah(collected)}</strong></div>
            <div><span>Sudah Cair</span><strong class="text-success">${formatRupiah(withdrawn)}</strong></div>
            <div><span>Saldo Tersisa</span><strong class="text-primary">${formatRupiah(available)}</strong></div>
        </div>
        <button type="button" class="btn btn-primary btn-full" id="detailDonateNowBtn" style="margin-bottom:18px;">
            <i class="fa-solid fa-hand-holding-heart"></i> Dukung Program Ini Sekarang
        </button>
        <h4 style="font-size:0.98rem; margin-bottom:6px;"><i class="fa-solid fa-hand-holding-heart text-primary"></i> Riwayat Donasi Program (${campDonors.length})</h4>
        <div class="detail-sub-list" style="margin-bottom:16px;">${donorsHtml}</div>
        <h4 style="font-size:0.98rem; margin-bottom:6px;"><i class="fa-solid fa-money-bill-transfer text-accent"></i> Riwayat Pencairan & Penyaluran (${campWithdrawals.length})</h4>
        <div class="detail-sub-list">${wdHtml}</div>
    `;

    bodyEl.querySelector("#detailDonateNowBtn")?.addEventListener("click", () => {
        closeDialog(modal);
        openDonateModal(camp.id);
    });

    openDialog(modal);
}

/* Modal Donasi & Struk */
function openReceiptModal(trx) {
    const modal = document.getElementById("receiptModal");
    const bodyEl = document.getElementById("receiptBoxBody");
    if (!modal || !bodyEl) return;

    latestReceiptText = [
        "BUKTI DONASI - JEJAKKEBAIKAN",
        `Kode Struk : ${trx.code}`,
        `Tanggal     : ${trx.date}`,
        `Penyumbang  : ${trx.donor}`,
        `Program     : ${trx.campaign}`,
        `Nominal     : ${formatRupiah(trx.amount)}`,
        `Pesan/Doa   : "${trx.note}"`
    ].join("\n");

    bodyEl.innerHTML = `
        <div class="receipt-row"><span class="stat-label">Kode Struk</span><strong class="text-primary">${escapeHTML(trx.code)}</strong></div>
        <div class="receipt-row"><span class="stat-label">Tanggal</span><strong>${escapeHTML(trx.date)}</strong></div>
        <div class="receipt-row"><span class="stat-label">Penyumbang</span><strong>${escapeHTML(trx.donor)}</strong></div>
        <div class="receipt-row"><span class="stat-label">Program</span><strong>${escapeHTML(trx.campaign)}</strong></div>
        <div class="receipt-row"><span class="stat-label">Nominal</span><strong>${formatRupiah(trx.amount)}</strong></div>
        <div class="receipt-row"><span class="stat-label">Pesan / Doa</span><span class="note-quote">"${escapeHTML(trx.note)}"</span></div>
    `;

    openDialog(modal);
}

function openDonateModal(id) {
    const modal = document.getElementById("donateModal");
    const camp = campaigns.find((c) => c.id === id);
    if (!modal || !camp) return;

    document.getElementById("donateCampaignId").value = camp.id;
    document.getElementById("modalCampaignTitle").innerHTML = `<i class="fa-solid fa-hand-holding-heart"></i> Menyumbang: ${escapeHTML(camp.title)}`;
    const donorInput = document.getElementById("donorName");
    if (currentUser && donorInput && !donorInput.value) {
        donorInput.value = currentUser.name;
    }
    document.getElementById("errDonorName").textContent = "";
    document.getElementById("errDonateAmount").textContent = "";

    openDialog(modal);
}

function initDonateModal() {
    const modal = document.getElementById("donateModal");
    const receiptModal = document.getElementById("receiptModal");
    const detailModal = document.getElementById("campaignDetailModal");
    const donateForm = document.getElementById("donateForm");
    const amountInput = document.getElementById("donateAmount");
    if (!modal || !donateForm) return;

    document.getElementById("closeModal")?.addEventListener("click", () => closeDialog(modal));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeDialog(modal);
    });

    document.getElementById("closeReceiptModal")?.addEventListener("click", () => closeDialog(receiptModal));
    document.getElementById("doneReceiptBtn")?.addEventListener("click", () => closeDialog(receiptModal));
    receiptModal?.addEventListener("click", (e) => {
        if (e.target === receiptModal) closeDialog(receiptModal);
    });

    document.getElementById("copyReceiptBtn")?.addEventListener("click", async () => {
        if (!latestReceiptText) return;
        try {
            await navigator.clipboard.writeText(latestReceiptText);
            showToast("Ringkasan struk donasi berhasil disalin!");
        } catch (_) {
            showToast("Salin otomatis tidak diizinkan browser ini.");
        }
    });

    document.getElementById("printReceiptBtn")?.addEventListener("click", () => {
        window.print();
    });

    document.getElementById("closeDetailModal")?.addEventListener("click", () => closeDialog(detailModal));
    detailModal?.addEventListener("click", (e) => {
        if (e.target === detailModal) closeDialog(detailModal);
    });

    document.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (amountInput) {
                amountInput.value = btn.dataset.amount;
                document.getElementById("errDonateAmount").textContent = "";
            }
        });
    });

    donateForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const campId = Number(document.getElementById("donateCampaignId").value);
        const donorName = document.getElementById("donorName").value.trim();
        const amount = Number(document.getElementById("donateAmount").value);
        const message = document.getElementById("donorMessage").value.trim() || "Semoga membawa manfaat bagi warga.";

        let isValid = true;
        document.getElementById("errDonorName").textContent = "";
        document.getElementById("errDonateAmount").textContent = "";

        if (donorName.length < 2) {
            document.getElementById("errDonorName").textContent = "Isi nama penyumbang minimal 2 huruf.";
            isValid = false;
        }
        if (!Number.isFinite(amount) || amount < 10000) {
            document.getElementById("errDonateAmount").textContent = "Nominal donasi minimal Rp 10.000.";
            isValid = false;
        }
        if (!isValid) return;

        const targetCamp = campaigns.find((c) => c.id === campId);
        if (targetCamp) {
            const newTrx = {
                code: generateReceiptCode(),
                date: getTodayFormatted(),
                donor: donorName,
                campaign: targetCamp.title,
                amount: amount,
                note: message
            };
            targetCamp.collected = Number(targetCamp.collected || 0) + amount;
            transactions.unshift(newTrx);
            saveData();
            donateForm.reset();
            closeDialog(modal);
            refreshAllViews();
            showToast(`Donasi ${formatRupiah(amount)} tercatat! Kode struk: ${newTrx.code}`);
            openReceiptModal(newTrx);
        }
    });
}

/* Modal Bukti Penyaluran */
function openProofModal(index) {
    const modal = document.getElementById("proofModal");
    const wd = withdrawals[index];
    if (!modal || !wd) return;

    document.getElementById("proofWithdrawalIndex").value = index;
    document.getElementById("proofStatus").value = wd.proofStatus || "Menunggu Bukti";
    document.getElementById("proofNote").value = wd.proofNote || "";
    document.getElementById("errProofNote").textContent = "";

    openDialog(modal);
}

function initProofModal() {
    const modal = document.getElementById("proofModal");
    const form = document.getElementById("proofForm");
    if (!modal || !form) return;

    document.getElementById("closeProofModal")?.addEventListener("click", () => closeDialog(modal));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeDialog(modal);
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const idx = Number(document.getElementById("proofWithdrawalIndex").value);
        const status = document.getElementById("proofStatus").value;
        const note = document.getElementById("proofNote").value.trim();

        if (!withdrawals[idx]) return;
        if (note.length < 6) {
            document.getElementById("errProofNote").textContent = "Tuliskan keterangan bukti penyaluran minimal 6 karakter.";
            return;
        }

        withdrawals[idx].proofStatus = status;
        withdrawals[idx].proofNote = note;
        saveData();
        closeDialog(modal);
        renderTransparency();
        showToast("Laporan bukti penyaluran berhasil diperbarui.");
    });
}

/* Modal Penarikan Dana */
function openWithdrawModal(campId) {
    if (!currentUser) {
        switchPage("akun");
        return;
    }

    const modal = document.getElementById("withdrawModal");
    const camp = campaigns.find((c) => c.id === campId);
    if (!modal || !camp) return;

    const available = Math.max(0, Number(camp.collected || 0) - Number(camp.withdrawn || 0));
    document.getElementById("withdrawCampaignId").value = camp.id;
    document.getElementById("withdrawModalTitle").innerHTML = `<i class="fa-solid fa-money-bill-transfer"></i> Cairkan Dana: ${escapeHTML(camp.title)}`;
    document.getElementById("withdrawAvailableLabel").textContent = formatRupiah(available);
    document.getElementById("withdrawBankLabel").textContent = `${currentUser.bank} - ${currentUser.accountNum}`;
    document.getElementById("withdrawAmount").value = available >= 50000 ? available : "";
    document.getElementById("errWithdrawAmount").textContent = "";
    document.getElementById("errWithdrawPurpose").textContent = "";

    openDialog(modal);
}

function initWithdrawModal() {
    const modal = document.getElementById("withdrawModal");
    const form = document.getElementById("withdrawForm");
    if (!modal || !form) return;

    document.getElementById("closeWithdrawModal")?.addEventListener("click", () => closeDialog(modal));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeDialog(modal);
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentUser) return;

        const campId = Number(document.getElementById("withdrawCampaignId").value);
        const amount = Number(document.getElementById("withdrawAmount").value);
        const purpose = document.getElementById("withdrawPurpose").value.trim();
        const targetCamp = campaigns.find((c) => c.id === campId);
        if (!targetCamp) return;

        const available = Math.max(0, Number(targetCamp.collected || 0) - Number(targetCamp.withdrawn || 0));

        let valid = true;
        document.getElementById("errWithdrawAmount").textContent = "";
        document.getElementById("errWithdrawPurpose").textContent = "";

        if (!Number.isFinite(amount) || amount < 50000) {
            document.getElementById("errWithdrawAmount").textContent = "Minimal pencairan dana adalah Rp 50.000.";
            valid = false;
        } else if (amount > available) {
            document.getElementById("errWithdrawAmount").textContent = `Melebihi saldo siap tarik (${formatRupiah(available)}).`;
            valid = false;
        }

        if (purpose.length < 10) {
            document.getElementById("errWithdrawPurpose").textContent = "Jelaskan keperluan penyaluran minimal 10 karakter.";
            valid = false;
        }

        if (!valid) return;

        targetCamp.withdrawn = Number(targetCamp.withdrawn || 0) + amount;
        withdrawals.unshift({
            date: getTodayFormatted(),
            organizer: targetCamp.organizer,
            campaign: targetCamp.title,
            destination: `${currentUser.bank} - ${currentUser.accountNum}`,
            amount: amount,
            purpose: purpose,
            proofStatus: "Menunggu Bukti",
            proofNote: "Baru dicairkan, bukti penyaluran belum diunggah."
        });

        saveData();
        form.reset();
        closeDialog(modal);
        refreshAllViews();
        showToast(`Pencairan ${formatRupiah(amount)} ke ${currentUser.bank} berhasil dicatat!`);
    });
}

/* Grafik & Halaman Buku Kas Terbuka */
function renderCategoryChart() {
    const container = document.getElementById("categoryChartContainer");
    if (!container) return;

    const isDark = document.body.classList.contains("dark-mode");
    const labelColor = isDark ? "#cbd5e1" : "#334155";
    const gridColor = isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(15, 23, 42, 0.09)";

    const dataByCat = ALL_CATEGORIES.map((cat) => {
        const matching = campaigns.filter((c) => c.category === cat);
        return {
            cat,
            collected: matching.reduce((s, c) => s + Number(c.collected || 0), 0),
            withdrawn: matching.reduce((s, c) => s + Number(c.withdrawn || 0), 0)
        };
    });

    const maxVal = Math.max(
        1000000,
        ...dataByCat.map((d) => Math.max(d.collected, d.withdrawn))
    );

    const svgW = 1060;
    const svgH = 240;
    const padLeft = 24;
    const padRight = 24;
    const padTop = 24;
    const padBottom = 44;
    const plotH = svgH - padTop - padBottom;
    const groupW = (svgW - padLeft - padRight) / dataByCat.length;
    const barW = Math.min(34, (groupW - 28) / 2);

    const barsMarkup = dataByCat.map((item, i) => {
        const centerX = padLeft + i * groupW + groupW / 2;
        const hIn = (item.collected / maxVal) * plotH;
        const hOut = (item.withdrawn / maxVal) * plotH;

        const xIn = centerX - barW - 3;
        const yIn = padTop + plotH - hIn;
        const xOut = centerX + 3;
        const yOut = padTop + plotH - hOut;

        const shortIn = formatShortRupiah(item.collected);
        const shortLabelsMap = {
            "Keagamaan & Rumah Ibadah": "Keagamaan",
            "Hewan & Satwa": "Hewan & Satwa",
            "Pemberdayaan UMKM": "UMKM",
            "Sosial & Kemanusiaan": "Sosial",
            "Infrastruktur Warga": "Infrastruktur"
        };
        const shortLabel = shortLabelsMap[item.cat] || item.cat;

        return `
            <line x1="${padLeft}" y1="${padTop + plotH}" x2="${svgW - padRight}" y2="${padTop + plotH}" stroke="${gridColor}" stroke-width="1.5" />
            <rect x="${xIn}" y="${yIn}" width="${barW}" height="${Math.max(2, hIn)}" rx="5" fill="#10b981">
                <title>${escapeHTML(item.cat)} - Masuk: ${formatRupiah(item.collected)}</title>
            </rect>
            <rect x="${xOut}" y="${yOut}" width="${barW}" height="${Math.max(2, hOut)}" rx="5" fill="#f97316">
                <title>${escapeHTML(item.cat)} - Cair: ${formatRupiah(item.withdrawn)}</title>
            </rect>
            <text x="${centerX}" y="${Math.max(14, yIn - 6)}" text-anchor="middle" font-size="11" font-weight="700" fill="${labelColor}">${shortIn}</text>
            <text x="${centerX}" y="${svgH - 14}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${labelColor}">${escapeHTML(shortLabel)}</text>
        `;
    }).join("");

    container.innerHTML = `
        <svg viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Grafik perbandingan donasi masuk dan pencairan per bidang">
            ${barsMarkup}
        </svg>
    `;
}

function renderTransparency() {
    const tbody = document.getElementById("transactionTableBody");
    const wbody = document.getElementById("withdrawalTableBody");
    if (!tbody || !wbody) return;

    const totalIn = campaigns.reduce((sum, c) => sum + Number(c.collected || 0), 0);
    const totalOut = campaigns.reduce((sum, c) => sum + Number(c.withdrawn || 0), 0);
    const balance = Math.max(0, totalIn - totalOut);

    document.getElementById("transTotalIn").textContent = formatRupiah(totalIn);
    document.getElementById("transTotalOut").textContent = formatRupiah(totalOut);
    document.getElementById("transBalance").textContent = formatRupiah(balance);

    renderCategoryChart();

    tbody.innerHTML = "";
    transactions.forEach((trx) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <span class="date-pill"><i class="fa-regular fa-calendar"></i> ${escapeHTML(trx.date)}</span><br>
                <span class="code-pill">${escapeHTML(trx.code || "JK-TERCATAT")}</span>
            </td>
            <td>
                <div class="donor-cell">
                    <span class="donor-avatar">${escapeHTML(getInitials(trx.donor))}</span>
                    <strong>${escapeHTML(trx.donor)}</strong>
                </div>
            </td>
            <td>${escapeHTML(trx.campaign)}</td>
            <td><span class="amount-badge">${formatRupiah(trx.amount)}</span></td>
            <td><span class="note-quote">"${escapeHTML(trx.note)}"</span></td>
        `;
        tbody.appendChild(row);
    });

    wbody.innerHTML = "";
    if (withdrawals.length === 0) {
        wbody.innerHTML = `<tr><td colspan="6" class="stat-label">Belum ada catatan pencairan dana.</td></tr>`;
        return;
    }

    withdrawals.forEach((wd, idx) => {
        const isDone = wd.proofStatus === "Tersalurkan";
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><span class="date-pill"><i class="fa-regular fa-calendar-check"></i> ${escapeHTML(wd.date)}</span></td>
            <td>
                <strong>${escapeHTML(wd.campaign)}</strong><br>
                <span class="stat-label">${escapeHTML(wd.organizer)}</span>
            </td>
            <td><span class="bank-badge" style="margin-top:0;"><i class="fa-solid fa-building-columns"></i> ${escapeHTML(wd.destination)}</span></td>
            <td><span class="amount-badge is-withdraw">${formatRupiah(wd.amount)}</span></td>
            <td>
                <span class="status-pill ${isDone ? "is-done" : "is-pending"}">
                    <i class="fa-solid ${isDone ? "fa-circle-check" : "fa-clock"}"></i> ${escapeHTML(wd.proofStatus || "Menunggu Bukti")}
                </span>
                <p style="font-size:0.86rem; margin-top:6px;">${escapeHTML(wd.purpose)}</p>
                <p class="stat-label" style="font-size:0.8rem; margin-top:3px;">Bukti: ${escapeHTML(wd.proofNote || "-")}</p>
            </td>
            <td>
                <button type="button" class="btn btn-outline btn-sm update-proof-btn"><i class="fa-solid fa-pen"></i> Update Bukti</button>
            </td>
        `;
        row.querySelector(".update-proof-btn")?.addEventListener("click", () => openProofModal(idx));
        wbody.appendChild(row);
    });
}

function initResetButton() {
    document.getElementById("resetDataBtn")?.addEventListener("click", () => {
        if (confirm("Kembalikan seluruh catatan program, donasi, dan pencairan ke data bawaan?")) {
            campaigns = cloneData(defaultCampaigns);
            transactions = cloneData(defaultTransactions);
            withdrawals = cloneData(defaultWithdrawals);
            lastHeroAnimatedKey = "";
            saveData();
            refreshAllViews();
            showToast("Data bawaan berhasil dipulihkan.");
        }
    });
}

/* Halaman Buka Galang Dana */
function renderCreateCampaignState() {
    const notice = document.getElementById("campaignAuthNotice");
    const submitBtn = document.getElementById("submitCampaignBtn");
    const organizerInput = document.getElementById("campOrganizer");
    if (!notice || !submitBtn) return;

    if (currentUser) {
        notice.innerHTML = `
            <span><i class="fa-solid fa-circle-check text-success"></i> Masuk sebagai <strong>${escapeHTML(currentUser.name)}</strong> (${escapeHTML(currentUser.bank)} - ${escapeHTML(currentUser.accountNum)})</span>
            <a href="#akun" class="link-arrow nav-trigger" data-page="akun">Ganti Akun</a>
        `;
        notice.querySelector(".nav-trigger")?.addEventListener("click", (e) => {
            e.preventDefault();
            switchPage("akun");
        });
        submitBtn.disabled = false;
        if (organizerInput && !organizerInput.value) {
            organizerInput.value = currentUser.name;
        }
    } else {
        notice.innerHTML = `
            <span><i class="fa-solid fa-triangle-exclamation text-accent"></i> <strong>Masuk atau daftar akun</strong> dulu agar programmu tercatat di akun dan dananya bisa dicairkan ke rekening tujuan.</span>
            <button type="button" class="btn btn-primary btn-sm" id="goToLoginFromCreate">Masuk / Daftar</button>
        `;
        document.getElementById("goToLoginFromCreate")?.addEventListener("click", () => switchPage("akun"));
        submitBtn.disabled = true;
    }
}

function initCreateCampaign() {
    const form = document.getElementById("createCampaignForm");
    const presetSelect = document.getElementById("campCoverPreset");
    const customGroup = document.getElementById("customCoverGroup");
    if (!form) return;

    presetSelect?.addEventListener("change", () => {
        if (customGroup) {
            customGroup.style.display = presetSelect.value === "custom" ? "block" : "none";
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentUser) {
            showToast("Silakan masuk atau daftar akun terlebih dahulu.");
            switchPage("akun");
            return;
        }

        const title = document.getElementById("campTitle").value.trim();
        const category = document.getElementById("campCategory").value;
        const target = Number(document.getElementById("campTarget").value);
        const organizer = document.getElementById("campOrganizer").value.trim();
        const daysLeft = Math.max(1, Number(document.getElementById("campDaysLeft")?.value || 21));
        const desc = document.getElementById("campDesc").value.trim();
        const presetVal = presetSelect?.value || "";
        const customUrl = document.getElementById("campCoverUrl")?.value.trim() || "";
        const coverUrl = presetVal === "custom" ? customUrl : presetVal;

        document.querySelectorAll("#createCampaignForm .error-msg").forEach((el) => {
            el.textContent = "";
        });

        let valid = true;

        if (title.length < 8) {
            document.getElementById("errTitle").textContent = "Judul program minimal 8 karakter.";
            valid = false;
        }
        if (!category) {
            document.getElementById("errCategory").textContent = "Pilih salah satu bidang program.";
            valid = false;
        }
        if (!Number.isFinite(target) || target < 500000) {
            document.getElementById("errTarget").textContent = "Target dana minimal Rp 500.000.";
            valid = false;
        }
        if (organizer.length < 3) {
            document.getElementById("errOrganizer").textContent = "Nama komunitas atau koordinator wajib diisi.";
            valid = false;
        }
        if (presetVal === "custom" && customUrl && !isSafeHttpUrl(customUrl)) {
            document.getElementById("errCoverUrl").textContent = "Gunakan URL gambar yang diawali http:// atau https://.";
            valid = false;
        }
        if (desc.length < 20) {
            document.getElementById("errDesc").textContent = "Cerita dan rincian anggaran minimal 20 karakter.";
            valid = false;
        }
        if (!valid) return;

        campaigns.unshift({
            id: Date.now(),
            title,
            category,
            organizer,
            ownerEmail: currentUser.email,
            target,
            collected: 0,
            withdrawn: 0,
            daysLeft,
            verified: true,
            coverUrl,
            desc,
            isCustom: true
        });

        saveData();
        form.reset();
        const daysInput = document.getElementById("campDaysLeft");
        if (daysInput) daysInput.value = "21";
        if (customGroup) customGroup.style.display = "none";
        switchPage("akun");
        showToast("Program berhasil ditayangkan dan siap menghimpun kebaikan!");
    });
}

/* Halaman Akun, Edit Profil & Pencairan */
function updateLiveRegisterPreview() {
    const nameVal = document.getElementById("regName")?.value.trim();
    const bankVal = document.getElementById("regBank")?.value;
    const accVal = document.getElementById("regAccountNum")?.value.trim();

    const previewBankEl = document.getElementById("previewBankAccount");
    const previewOwnerEl = document.getElementById("previewOwnerName");
    const previewChipEl = document.getElementById("previewBankChip");

    if (previewBankEl) {
        if (bankVal && accVal) {
            previewBankEl.textContent = `${bankVal} • ${accVal}`;
        } else if (bankVal) {
            previewBankEl.textContent = `${bankVal} • Masukkan no. rekening`;
        } else if (accVal) {
            previewBankEl.textContent = `Tujuan • ${accVal}`;
        } else {
            previewBankEl.textContent = "Pilih bank & isi nomor rekening";
        }
    }

    if (previewOwnerEl) {
        previewOwnerEl.textContent = `Atas nama: ${nameVal || "-"}`;
    }

    if (previewChipEl) {
        const ready = Boolean(nameVal && bankVal && accVal);
        previewChipEl.innerHTML = ready
            ? '<i class="fa-solid fa-circle-check"></i> Siap Didaftarkan'
            : '<i class="fa-solid fa-shield-halved"></i> Lengkapi Data';
    }
}

function updateAccountStepper() {
    const s1 = document.getElementById("stepCol1");
    const s2 = document.getElementById("stepCol2");
    const s3 = document.getElementById("stepCol3");
    const st1 = document.getElementById("stepStatus1");
    const st2 = document.getElementById("stepStatus2");
    const st3 = document.getElementById("stepStatus3");
    if (!s1 || !s2 || !s3) return;

    [s1, s2, s3].forEach((el) => el.classList.remove("is-active", "is-done"));

    if (!currentUser) {
        s1.classList.add("is-active");
        s2.classList.add("is-active");
        if (st1) st1.textContent = "Masuk atau daftar baru";
        if (st2) st2.textContent = "Tautkan bank / e-wallet";
        if (st3) st3.textContent = "Terbuka setelah masuk";
    } else {
        s1.classList.add("is-done");
        s2.classList.add("is-done");
        s3.classList.add("is-active");
        if (st1) st1.textContent = currentUser.name;
        if (st2) st2.textContent = `${currentUser.bank} (${currentUser.accountNum})`;
        if (st3) st3.textContent = "Dompet aktif & siap tarik";
    }
}

function initAccountForms() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const editProfileForm = document.getElementById("editProfileForm");
    const toggleEditBtn = document.getElementById("toggleEditProfileBtn");
    const cancelEditBtn = document.getElementById("cancelEditProfileBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const fillDemoBtn = document.getElementById("fillDemoRegBtn");

    ["regName", "regBank", "regAccountNum"].forEach((id) => {
        document.getElementById(id)?.addEventListener("input", updateLiveRegisterPreview);
        document.getElementById(id)?.addEventListener("change", updateLiveRegisterPreview);
    });

    toggleEditBtn?.addEventListener("click", () => {
        if (!currentUser || !editProfileForm) return;
        const willShow = editProfileForm.style.display === "none";
        if (willShow) {
            document.getElementById("editProfileName").value = currentUser.name;
            document.getElementById("editProfilePhone").value = currentUser.phone;
            document.getElementById("editProfileBank").value = currentUser.bank;
            document.getElementById("editProfileAccountNum").value = currentUser.accountNum;
            document.querySelectorAll("#editProfileForm .error-msg").forEach((el) => {
                el.textContent = "";
            });
        }
        editProfileForm.style.display = willShow ? "block" : "none";
    });

    cancelEditBtn?.addEventListener("click", () => {
        if (editProfileForm) editProfileForm.style.display = "none";
    });

    editProfileForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentUser) return;

        const name = document.getElementById("editProfileName").value.trim();
        const phone = document.getElementById("editProfilePhone").value.trim();
        const bank = document.getElementById("editProfileBank").value;
        const accountNum = document.getElementById("editProfileAccountNum").value.trim();

        document.querySelectorAll("#editProfileForm .error-msg").forEach((el) => {
            el.textContent = "";
        });

        let valid = true;

        if (name.length < 3) {
            document.getElementById("errEditName").textContent = "Nama minimal 3 huruf.";
            valid = false;
        }
        if (phone.replace(/\D/g, "").length < 9) {
            document.getElementById("errEditPhone").textContent = "Nomor WhatsApp belum valid.";
            valid = false;
        }
        if (!bank) {
            document.getElementById("errEditBank").textContent = "Pilih bank atau e-wallet tujuan.";
            valid = false;
        }
        if (accountNum.length < 6) {
            document.getElementById("errEditAccNum").textContent = "Nomor rekening/HP minimal 6 digit.";
            valid = false;
        }
        if (!valid) return;

        currentUser.name = name;
        currentUser.phone = phone;
        currentUser.bank = bank;
        currentUser.accountNum = accountNum;

        users = users.map((u) =>
            u.email.toLowerCase() === currentUser.email.toLowerCase()
                ? { ...u, name, phone, bank, accountNum }
                : u
        );
        saveData();
        editProfileForm.style.display = "none";
        refreshAllViews();
        showToast("Profil dan rekening tujuan berhasil diperbarui!");
    });

    fillDemoBtn?.addEventListener("click", () => {
        const suffix = String(Math.floor(100 + Math.random() * 899));
        document.getElementById("regName").value = "Siti Nur Haliza";
        document.getElementById("regPhone").value = "081355667" + suffix;
        document.getElementById("regEmail").value = `haliza${suffix}@jejakkebaikan.id`;
        document.getElementById("regPassword").value = "123456";
        document.getElementById("regBank").value = "Bank Mandiri";
        document.getElementById("regAccountNum").value = "150009988" + suffix;
        updateLiveRegisterPreview();
        showToast("Contoh data akun baru sudah terisi otomatis.");
    });

    loginForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        document.getElementById("errLoginEmail").textContent = "";
        document.getElementById("errLoginPass").textContent = "";

        const matchedUser = users.find(
            (u) => u.email.toLowerCase() === email && u.password === password
        );
        if (!matchedUser) {
            document.getElementById("errLoginPass").textContent = "Email atau kata sandi belum sesuai.";
            return;
        }

        currentUser = matchedUser;
        saveData();
        refreshAllViews();
        showToast(`Selamat datang kembali, ${currentUser.name}!`);
    });

    registerForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const phone = document.getElementById("regPhone").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const bank = document.getElementById("regBank").value;
        const accountNum = document.getElementById("regAccountNum").value.trim();

        document.querySelectorAll("#registerForm .error-msg").forEach((el) => {
            el.textContent = "";
        });

        let valid = true;

        if (name.length < 3) {
            document.getElementById("errRegName").textContent = "Nama minimal 3 huruf.";
            valid = false;
        }
        if (phone.replace(/\D/g, "").length < 9) {
            document.getElementById("errRegPhone").textContent = "Nomor WhatsApp belum valid.";
            valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("errRegEmail").textContent = "Masukkan email yang valid.";
            valid = false;
        } else if (users.some((u) => u.email.toLowerCase() === email)) {
            document.getElementById("errRegEmail").textContent = "Email ini sudah terdaftar. Silakan masuk di kolom kiri.";
            valid = false;
        }
        if (password.length < 6) {
            document.getElementById("errRegPass").textContent = "Kata sandi minimal 6 karakter.";
            valid = false;
        }
        if (!bank) {
            document.getElementById("errRegBank").textContent = "Pilih bank atau e-wallet tujuan pencairan.";
            valid = false;
        }
        if (accountNum.length < 6) {
            document.getElementById("errRegAccNum").textContent = "Nomor rekening/HP minimal 6 digit.";
            valid = false;
        }

        if (!valid) return;

        const newUser = { name, phone, email, password, bank, accountNum };
        users.push(newUser);
        currentUser = newUser;
        saveData();
        registerForm.reset();
        updateLiveRegisterPreview();
        refreshAllViews();
        showToast("Akun berhasil dibuat! Kamu sudah bisa buka galang dana.");
    });

    logoutBtn?.addEventListener("click", () => {
        currentUser = null;
        if (editProfileForm) editProfileForm.style.display = "none";
        saveData();
        refreshAllViews();
        showToast("Kamu telah keluar dari akun.");
    });
}

function renderAccountDashboard() {
    const navLabel = document.getElementById("navAccountLabel");
    const authSection = document.getElementById("authSection");
    const dashboardSection = document.getElementById("dashboardSection");
    updateAccountStepper();
    updateLiveRegisterPreview();

    if (!authSection || !dashboardSection) return;

    if (!currentUser) {
        if (navLabel) navLabel.textContent = "Masuk / Daftar";
        authSection.style.display = "grid";
        dashboardSection.style.display = "none";
        return;
    }

    if (navLabel) navLabel.textContent = currentUser.name.split(" ")[0];
    authSection.style.display = "none";
    dashboardSection.style.display = "block";

    document.getElementById("profileAvatar").textContent = getInitials(currentUser.name);
    document.getElementById("profileName").textContent = currentUser.name;
    document.getElementById("profileEmail").textContent = `${currentUser.email} • ${currentUser.phone}`;
    document.getElementById("profileBank").innerHTML = `<i class="fa-solid fa-building-columns"></i> ${escapeHTML(currentUser.bank)} - ${escapeHTML(currentUser.accountNum)}`;

    const myCamps = campaigns.filter((c) => c.ownerEmail === currentUser.email);
    const totalCollected = myCamps.reduce((s, c) => s + Number(c.collected || 0), 0);
    const totalWithdrawn = myCamps.reduce((s, c) => s + Number(c.withdrawn || 0), 0);
    const availableBalance = Math.max(0, totalCollected - totalWithdrawn);

    document.getElementById("myTotalCollected").textContent = formatRupiah(totalCollected);
    document.getElementById("myTotalWithdrawn").textContent = formatRupiah(totalWithdrawn);
    document.getElementById("myAvailableBalance").textContent = formatRupiah(availableBalance);

    const myListEl = document.getElementById("myCampaignsList");
    myListEl.innerHTML = "";

    if (myCamps.length === 0) {
        myListEl.innerHTML = `
            <div class="empty-state">
                <p style="margin-bottom: 14px;">Belum ada program galang dana yang terdaftar di akun ini.</p>
                <button type="button" class="btn btn-primary btn-sm" id="emptyCreateCampBtn"><i class="fa-solid fa-plus"></i> Buat Program Pertama</button>
            </div>
        `;
        document.getElementById("emptyCreateCampBtn")?.addEventListener("click", () => switchPage("buat-kampanye"));
        return;
    }

    myCamps.forEach((camp) => {
        const collected = Number(camp.collected || 0);
        const withdrawn = Number(camp.withdrawn || 0);
        const avail = Math.max(0, collected - withdrawn);

        const card = document.createElement("article");
        card.className = "wallet-camp-card";
        card.innerHTML = `
            <div>
                <span class="camp-cat" style="margin-bottom: 10px;">${escapeHTML(camp.category)}</span>
                <h3 style="font-size: 1.12rem; margin-bottom: 6px;">${escapeHTML(camp.title)}</h3>
                <p class="stat-label">${escapeHTML(camp.desc)}</p>
            </div>
            <div>
                <div class="wallet-breakdown" style="margin-bottom: 14px;">
                    <div>
                        <span>Terkumpul</span>
                        <strong>${formatRupiah(collected)}</strong>
                    </div>
                    <div>
                        <span>Sudah Cair</span>
                        <strong class="text-success">${formatRupiah(withdrawn)}</strong>
                    </div>
                    <div>
                        <span>Siap Tarik</span>
                        <strong class="text-primary">${formatRupiah(avail)}</strong>
                    </div>
                </div>
                <button type="button" class="btn btn-accent btn-full withdraw-btn" ${avail < 50000 ? "disabled" : ""}>
                    <i class="fa-solid fa-money-bill-transfer"></i> ${avail < 50000 ? "Saldo Minimal Tarik Rp 50.000" : "Cairkan ke " + escapeHTML(currentUser.bank)}
                </button>
            </div>
        `;
        card.querySelector(".withdraw-btn")?.addEventListener("click", () => openWithdrawModal(camp.id));
        myListEl.appendChild(card);
    });
}

function refreshAllViews() {
    renderHome();
    updateCampaignList();
    renderTransparency();
    renderCreateCampaignState();
    renderAccountDashboard();
}

document.addEventListener("DOMContentLoaded", () => {
    initUI();
    initNavigation();
    initCampaignFilters();
    initDonateModal();
    initProofModal();
    initWithdrawModal();
    initResetButton();
    initCreateCampaign();
    initAccountForms();

    const initialPage = window.location.hash.replace(/^#/, "");
    switchPage(VALID_PAGES.includes(initialPage) ? initialPage : "beranda", false);
});
