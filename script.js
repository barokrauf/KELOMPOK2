// Data Awal Default
const defaultCampaigns = [
    {
        id: 1,
        title: "Pengadaan Buku & Pojok Baca Desa Tunas",
        category: "Pendidikan",
        organizer: "Komunitas Literasi Muda",
        target: 10000000,
        collected: 7250000,
        desc: "Pengadaan 300 buku bacaan anak dan rak kayu untuk perpustakaan komunitas desa.",
        isCustom: false
    },
    {
        id: 2,
        title: "Bantuan Air Bersih & Filter Sumur Warga",
        category: "Lingkungan",
        organizer: "Relawan Hijau Bersama",
        target: 15000000,
        collected: 11500000,
        desc: "Instalasi 3 unit penyaring air bersih untuk 120 kepala keluarga terdampak kekeringan.",
        isCustom: false
    },
    {
        id: 3,
        title: "Dapur Umum & Logistik Korban Banjir Bandang",
        category: "Bencana Alam",
        organizer: "Posko Siaga Warga",
        target: 20000000,
        collected: 14800000,
        desc: "Penyediaan makanan siap saji, selimut, dan obat-obatan dasar selama masa tanggap darurat.",
        isCustom: false
    }
];

const defaultTransactions = [
    { date: "05 Des 2026", donor: "Siti Nur Haliza", campaign: "Pengadaan Buku & Pojok Baca Desa Tunas", amount: 500000, note: "Semoga bermanfaat untuk adik-adik." },
    { date: "07 Des 2026", donor: "Hamba Allah", campaign: "Bantuan Air Bersih & Filter Sumur Warga", amount: 1250000, note: "Semangat tim relawan!" },
    { date: "08 Des 2026", donor: "Noviani Resya", campaign: "Dapur Umum & Logistik Korban Banjir Bandang", amount: 750000, note: "Semoga kondisi segera pulih." }
];

function loadStorageArray(key, fallback) {
    try {
        const parsed = JSON.parse(localStorage.getItem(key));
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
    } catch (_) {
        return fallback;
    }
}

let campaigns = loadStorageArray("bb_campaigns", defaultCampaigns);
let transactions = loadStorageArray("bb_transactions", defaultTransactions);

function saveData() {
    localStorage.setItem("bb_campaigns", JSON.stringify(campaigns));
    localStorage.setItem("bb_transactions", JSON.stringify(transactions));
}

function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function switchPage(pageId) {
    document.querySelectorAll(".page-view").forEach(view => {
        view.classList.remove("active");
    });

    const targetView = document.getElementById("page-" + pageId);
    if (targetView) {
        targetView.classList.add("active");
    }

    document.querySelectorAll(".nav-links .nav-trigger").forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageId);
    });

    const navLinks = document.getElementById("navLinks");
    if (navLinks) navLinks.classList.remove("open");

    window.scrollTo({ top: 0, behavior: "smooth" });
    refreshAllViews();
}

function initNavigation() {
    document.querySelectorAll(".nav-trigger").forEach(el => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            const targetPage = el.dataset.page;
            if (targetPage) {
                switchPage(targetPage);
            }
        });
    });
}

// 1. Fitur Dark Mode & Mobile Menu
function initUI() {
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (localStorage.getItem("bb_theme") === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("bb_theme", isDark ? "dark" : "light");
            themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }
}

// 2. Render Kartu Kampanye (Manipulasi DOM)
function createCampaignCard(camp) {
    const percent = Math.min(100, Math.round((camp.collected / camp.target) * 100));
    const article = document.createElement("article");
    article.className = "campaign-card";
    article.innerHTML = `
        <div>
            <div class="camp-meta">
                <span class="camp-cat">${camp.category}</span>
                <span><i class="fa-solid fa-circle-check text-success"></i> Terverifikasi</span>
            </div>
            <h3>${camp.title}</h3>
            <p class="camp-desc">${camp.desc}</p>
        </div>
        <div>
            <small class="stat-label">Oleh: <strong>${camp.organizer}</strong></small>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${percent}%"></div>
            </div>
            <div class="camp-funding">
                <span>Terkumpul: <strong>${formatRupiah(camp.collected)}</strong></span>
                <span>${percent}%</span>
            </div>
            <div class="card-actions">
                <button type="button" class="btn btn-primary btn-full" onclick="openDonateModal(${camp.id})">Donasi Sekarang</button>
                ${camp.isCustom ? `<button type="button" class="btn btn-danger" title="Hapus Kampanye" onclick="deleteCampaign(${camp.id})"><i class="fa-solid fa-trash"></i></button>` : ""}
            </div>
        </div>
    `;
    return article;
}

// 3. Render Beranda
function renderHome() {
    const featuredContainer = document.getElementById("featuredCampaigns");
    if (!featuredContainer) return;

    const totalDana = campaigns.reduce((sum, item) => sum + Number(item.collected || 0), 0);
    const danaEl = document.getElementById("totalDanaHero");
    const campEl = document.getElementById("totalKampanyeHero");
    const donorEl = document.getElementById("totalDonaturHero");

    if (danaEl) danaEl.textContent = formatRupiah(totalDana);
    if (campEl) campEl.textContent = `${campaigns.length} Program`;
    if (donorEl) donorEl.textContent = `${transactions.length + 142} Orang`;

    featuredContainer.innerHTML = "";
    campaigns.slice(0, 3).forEach(camp => {
        featuredContainer.appendChild(createCampaignCard(camp));
    });
}

// 4. Render Daftar Kampanye + Pencarian & Filter Real-time
function updateCampaignList() {
    const listContainer = document.getElementById("allCampaignsList");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    if (!listContainer || !searchInput || !categoryFilter) return;

    const keyword = searchInput.value.toLowerCase().trim();
    const selectedCat = categoryFilter.value;

    const filtered = campaigns.filter(c => {
        const matchText = c.title.toLowerCase().includes(keyword) || c.organizer.toLowerCase().includes(keyword);
        const matchCat = selectedCat === "Semua" || c.category === selectedCat;
        return matchText && matchCat;
    });

    listContainer.innerHTML = "";
    if (filtered.length === 0) {
        listContainer.innerHTML = `<p class="stat-label">Tidak ada kampanye yang sesuai dengan pencarian Anda.</p>`;
        return;
    }
    filtered.forEach(camp => listContainer.appendChild(createCampaignCard(camp)));
}

function initCampaignFilters() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    if (searchInput) searchInput.addEventListener("input", updateCampaignList);
    if (categoryFilter) categoryFilter.addEventListener("change", updateCampaignList);
}

window.deleteCampaign = function(id) {
    if (confirm("Hapus kampanye ini dari daftar?")) {
        campaigns = campaigns.filter(c => c.id !== id);
        saveData();
        refreshAllViews();
    }
};

// 5. Modal & Validasi Form Donasi
window.openDonateModal = function(id) {
    const modal = document.getElementById("donateModal");
    const camp = campaigns.find(c => c.id === id);
    if (!modal || !camp) return;

    document.getElementById("donateCampaignId").value = camp.id;
    document.getElementById("modalCampaignTitle").textContent = `Donasi: ${camp.title}`;
    document.getElementById("errDonorName").textContent = "";
    document.getElementById("errDonateAmount").textContent = "";

    if (typeof modal.showModal === "function") {
        modal.showModal();
    } else {
        modal.setAttribute("open", "");
    }
};

function closeDonateModal(modal) {
    if (!modal) return;
    if (typeof modal.close === "function") {
        modal.close();
    } else {
        modal.removeAttribute("open");
    }
}

function initDonateModal() {
    const modal = document.getElementById("donateModal");
    const closeModalBtn = document.getElementById("closeModal");
    const donateForm = document.getElementById("donateForm");
    if (!modal || !donateForm) return;

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => closeDonateModal(modal));
    }

    donateForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const campId = Number(document.getElementById("donateCampaignId").value);
        const donorName = document.getElementById("donorName").value.trim();
        const amount = Number(document.getElementById("donateAmount").value);
        const message = document.getElementById("donorMessage").value.trim() || "Mendukung penuh program ini.";

        let isValid = true;
        document.getElementById("errDonorName").textContent = "";
        document.getElementById("errDonateAmount").textContent = "";

        if (donorName.length < 2) {
            document.getElementById("errDonorName").textContent = "Nama donatur minimal 2 karakter.";
            isValid = false;
        }
        if (isNaN(amount) || amount < 10000) {
            document.getElementById("errDonateAmount").textContent = "Minimal donasi adalah Rp 10.000.";
            isValid = false;
        }

        if (!isValid) return;

        const targetCamp = campaigns.find(c => c.id === campId);
        if (targetCamp) {
            targetCamp.collected += amount;
            const today = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
            transactions.unshift({
                date: today,
                donor: donorName,
                campaign: targetCamp.title,
                amount: amount,
                note: message
            });
            saveData();
            donateForm.reset();
            closeDonateModal(modal);
            alert(`Terima kasih ${donorName}! Donasi sebesar ${formatRupiah(amount)} berhasil dicatat secara transparan.`);
            refreshAllViews();
        }
    });
}

// 6. Halaman Transparansi
function renderTransparency() {
    const tbody = document.getElementById("transactionTableBody");
    if (!tbody) return;

    const totalIn = campaigns.reduce((sum, c) => sum + Number(c.collected || 0), 0);
    const totalOut = Math.round(totalIn * 0.85);
    const balance = totalIn - totalOut;

    const inEl = document.getElementById("transTotalIn");
    const outEl = document.getElementById("transTotalOut");
    const balEl = document.getElementById("transBalance");

    if (inEl) inEl.textContent = formatRupiah(totalIn);
    if (outEl) outEl.textContent = formatRupiah(totalOut);
    if (balEl) balEl.textContent = formatRupiah(balance);

    tbody.innerHTML = "";
    transactions.forEach(trx => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${trx.date}</td>
            <td><strong>${trx.donor}</strong></td>
            <td>${trx.campaign}</td>
            <td class="text-primary"><strong>${formatRupiah(trx.amount)}</strong></td>
            <td>${trx.note}</td>
        `;
        tbody.appendChild(row);
    });
}

function initResetButton() {
    const resetBtn = document.getElementById("resetDataBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (confirm("Kembalikan data transaksi dan kampanye ke pengaturan awal?")) {
                localStorage.removeItem("bb_campaigns");
                localStorage.removeItem("bb_transactions");
                campaigns = [...defaultCampaigns];
                transactions = [...defaultTransactions];
                refreshAllViews();
            }
        });
    }
}

// 7. Validasi Form Buat Kampanye Baru
function initCreateCampaign() {
    const form = document.getElementById("createCampaignForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("campTitle").value.trim();
        const category = document.getElementById("campCategory").value;
        const target = Number(document.getElementById("campTarget").value);
        const organizer = document.getElementById("campOrganizer").value.trim();
        const desc = document.getElementById("campDesc").value.trim();

        document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");
        let valid = true;

        if (title.length < 8) {
            document.getElementById("errTitle").textContent = "Judul kampanye minimal 8 karakter.";
            valid = false;
        }
        if (!category) {
            document.getElementById("errCategory").textContent = "Silakan pilih kategori program.";
            valid = false;
        }
        if (isNaN(target) || target < 500000) {
            document.getElementById("errTarget").textContent = "Target dana minimal Rp 500.000.";
            valid = false;
        }
        if (organizer.length < 3) {
            document.getElementById("errOrganizer").textContent = "Nama penyelenggara wajib diisi.";
            valid = false;
        }
        if (desc.length < 20) {
            document.getElementById("errDesc").textContent = "Deskripsi & rincian anggaran minimal 20 karakter.";
            valid = false;
        }

        if (!valid) return;

        const newCampaign = {
            id: Date.now(),
            title,
            category,
            organizer,
            target,
            collected: 0,
            desc,
            isCustom: true
        };

        campaigns.unshift(newCampaign);
        saveData();
        form.reset();
        alert("Kampanye baru berhasil dipublikasikan!");
        switchPage("kampanye");
    });
}

function refreshAllViews() {
    renderHome();
    updateCampaignList();
    renderTransparency();
}

// Jalankan saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
    initUI();
    initNavigation();
    initCampaignFilters();
    initDonateModal();
    initResetButton();
    initCreateCampaign();
    refreshAllViews();
});