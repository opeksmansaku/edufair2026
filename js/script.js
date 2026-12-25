// ========================
// KONFIGURASI KODE AKSES PREVIEW
// Ubah sesuai kode pilihan panitia (tidak peka huruf besar/kecil)
// ========================
const KODE_AKSES_PREVIEW = "ASTRAFERA2026";

// ========================
// DATA STRUKTUR KEPANITIAAN
// ========================
const pengurusInti = [
    { jabatan: "Penanggung Jawab", nama: "Bapak Sudarmoyo" },
    { jabatan: "Ketua Pelaksana", nama: "Bapak Gito Brahmana" },
    { jabatan: "Sekretaris", nama: "Ibu Ica" },
    { jabatan: "Bendahara", nama: "Ibu Eva" }
];

const strukturDivisi = [
    {
        nama: "EVENT",
        anggota: [
            { nama: "Rizky Adi Komara", kadiv: true },
            { nama: "Singgil Amarullah Hasanudin", kadiv: false }
        ]
    },
    {
        nama: "HUBUNGAN MASYARAKAT",
        anggota: [
            { nama: "Trie Rara Rengganis", kadiv: true },
            { nama: "Kiki Firmansyah", kadiv: false },
            { nama: "Rahmah Apriliani", kadiv: false }
        ]
    },
    {
        nama: "MULTIMEDIA",
        anggota: [
            { nama: "Namira Danish Al Aziz", kadiv: true },
            { nama: "Naufal Syamil Adzaki", kadiv: false },
            { nama: "M. Raghip Dwi Agustian", kadiv: false }
        ]
    },
    {
        nama: "KOMDIS",
        anggota: [
            { nama: "Regina Dwi Utami", kadiv: true },
            { nama: "Razita Najla Humaira", kadiv: false },
            { nama: "Gregorius Danielle Keandre", kadiv: false }
        ]
    },
    {
        nama: "REGISTRASI",
        anggota: [
            { nama: "Jevana Izza Latief", kadiv: true },
            { nama: "Ayu Nadia Sintiasari", kadiv: false },
            { nama: "Jingga Attiyatul Tahira", kadiv: false }
        ]
    },
    {
        nama: "FnB",
        anggota: [
            { nama: "Adinda Jahra Fauziah", kadiv: true },
            { nama: "Talitha Zahira Nur Hasna", kadiv: false }
        ]
    },
    {
        nama: "KREATIF",
        anggota: [
            { nama: "Nabila Anindya Puteri", kadiv: true },
            { nama: "Zahra Ramadhani", kadiv: false }
        ]
    },
    {
        nama: "LOGISTIK",
        anggota: [
            { nama: "Nizam", kadiv: true },
            { nama: "Fathir", kadiv: false }
        ]
    }
];

// ========================
// DATA KAMPUS (contoh — silakan ubah/tambah sesuai peserta resmi)
// ========================
const daftarKampus = [
    {
        id: "itb",
        nama: "Institut Teknologi Bandung (ITB)",
        kategori: "PTN",
        kota: "Bandung",
        stand: "Stand A1",
        deskripsi: "Informasi jalur SNBP, SNBT, dan Mandiri serta pengenalan fakultas.",
        jurusan: ["Teknik Informatika (STEI)", "Teknik Sipil", "Arsitektur", "Manajemen (SBM)"],
        jalur: "SNBP, SNBT, Seleksi Mandiri ITB, serta info beasiswa."
    },
    {
        id: "unpad",
        nama: "Universitas Padjadjaran (UNPAD)",
        kategori: "PTN",
        kota: "Bandung / Sumedang",
        stand: "Stand A2",
        deskripsi: "Konsultasi program studi favorit, rumpun saintek & soshum.",
        jurusan: ["Pendidikan Dokter", "Ilmu Hukum", "Ilmu Komunikasi", "Psikologi"],
        jalur: "SNBP, SNBT, SMUP UNPAD, dan informasi KIP Kuliah."
    },
    {
        id: "ui",
        nama: "Universitas Indonesia (UI)",
        kategori: "PTN",
        kota: "Depok",
        stand: "Stand A3",
        deskripsi: "Info beasiswa, SIMAK UI, dan kehidupan kampus.",
        jurusan: ["Ilmu Komputer", "Kedokteran", "Akuntansi", "Hubungan Internasional"],
        jalur: "SNBP, SNBT, SIMAK UI, dan PPKB."
    },
    {
        id: "telkom",
        nama: "Telkom University",
        kategori: "PTS",
        kota: "Bandung",
        stand: "Stand B1",
        deskripsi: "Pendaftaran jalur rapor, beasiswa, dan jurusan teknologi/bisnis.",
        jurusan: ["Informatika", "Teknik Telekomunikasi", "Desain Komunikasi Visual", "Sistem Informasi"],
        jalur: "Jalur Rapor, Jalur UTG, Beasiswa Unggulan."
    },
    {
        id: "uniku",
        nama: "Universitas Kuningan (UNIKU)",
        kategori: "PTS",
        kota: "Kuningan",
        stand: "Stand B2",
        deskripsi: "Kampus kebanggaan Kuningan dengan berbagai pilihan fakultas unggulan.",
        jurusan: ["Teknik Informatika", "Manajemen", "Pendidikan Bahasa Inggris", "Ilmu Hukum"],
        jalur: "Gelombang PMB, jalur prestasi akademik/non-akademik, dan beasiswa."
    },
    {
        id: "stan",
        nama: "Politeknik Keuangan Negara STAN",
        kategori: "Kedinasan",
        kota: "Tangerang Selatan",
        stand: "Stand C1",
        deskripsi: "Sharing session seputar seleksi sekolah kedinasan dan tips belajar.",
        jurusan: ["Akuntansi Sektor Publik", "Manajemen Keuangan Negara", "Manajemen Aset Publik"],
        jalur: "SPMB PKN STAN (SKD, seleksi kesehatan & wawancara sesuai ketentuan terbaru)."
    }
];

// ========================
// RENDER STRUKTUR KEPANITIAAN
// ========================
const coreContainer = document.getElementById("coreCommitteeContainer");
const divisionContainer = document.getElementById("divisionContainer");

function renderKepanitiaan() {
    coreContainer.innerHTML = "";
    pengurusInti.forEach(item => {
        const card = document.createElement("div");
        card.className = "glass-panel core-card reveal visible";
        card.innerHTML = `
            <span class="core-role">${item.jabatan}</span>
            <p class="core-name">${item.nama}</p>
        `;
        coreContainer.appendChild(card);
    });

    divisionContainer.innerHTML = "";
    strukturDivisi.forEach(divisi => {
        const card = document.createElement("div");
        card.className = "glass-panel division-card reveal visible";

        const membersHtml = divisi.anggota.map(person => `
            <li class="member-item ${person.kadiv ? "is-kadiv" : ""}">
                <span>${person.nama}</span>
                ${person.kadiv ? `<span class="kadiv-badge" title="Kadiv (Kepala Divisi)">K</span>` : ""}
            </li>
        `).join("");

        card.innerHTML = `
            <div class="division-header">
                <h3>${divisi.nama}</h3>
                <span class="member-count">${divisi.anggota.length} orang</span>
            </div>
            <ul class="member-list">${membersHtml}</ul>
        `;
        divisionContainer.appendChild(card);
    });
}

// ========================
// MODE PERENCANAAN vs PREVIEW ACARA (KODE AKSES)
// ========================
const planningView = document.getElementById("planningView");
const eventView = document.getElementById("eventView");
const previewActionBtn = document.getElementById("previewActionBtn");
const previewBtnIcon = document.getElementById("previewBtnIcon");
const previewBtnLabel = document.getElementById("previewBtnLabel");
const lockFromBanner = document.getElementById("lockFromBanner");

const accessModal = document.getElementById("accessModal");
const accessClose = document.getElementById("accessClose");
const accessForm = document.getElementById("accessForm");
const accessCodeInput = document.getElementById("accessCodeInput");
const toggleCodeVisibility = document.getElementById("toggleCodeVisibility");
const accessError = document.getElementById("accessError");

let isEventUnlocked = sessionStorage.getItem("edufair-unlocked") === "true";

function observeAllReveals() {
    const scope = isEventUnlocked ? eventView : planningView;
    scope.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

function terapkanModeTampilan(unlocked) {
    isEventUnlocked = unlocked;
    document.body.classList.toggle("mode-event", unlocked);
    document.body.classList.toggle("mode-planning", !unlocked);

    planningView.hidden = unlocked;
    eventView.hidden = !unlocked;

    previewBtnIcon.textContent = unlocked ? "🔓" : "🔒";
    previewBtnLabel.textContent = unlocked ? "Kunci" : "Preview";
    previewActionBtn.title = unlocked ? "Kembali ke Struktur Kepanitiaan" : "Buka Preview Acara";

    tutupMenuMobile();
    window.scrollTo({ top: 0, behavior: "smooth" });
    observeAllReveals();
    perbaruiLinkAktif();
}

function bukaModalAkses() {
    tutupMenuMobile();
    accessError.textContent = "";
    accessCodeInput.value = "";
    accessCodeInput.type = "password";
    toggleCodeVisibility.textContent = "👁️";
    accessModal.classList.add("open");
    accessModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => accessCodeInput.focus(), 120);
}

function tutupModalAkses() {
    accessModal.classList.remove("open");
    accessModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

previewActionBtn.addEventListener("click", () => {
    if (isEventUnlocked) {
        sessionStorage.removeItem("edufair-unlocked");
        terapkanModeTampilan(false);
    } else {
        bukaModalAkses();
    }
});

document.querySelectorAll(".btn-trigger-unlock").forEach(btn => {
    btn.addEventListener("click", bukaModalAkses);
});

lockFromBanner.addEventListener("click", () => {
    sessionStorage.removeItem("edufair-unlocked");
    terapkanModeTampilan(false);
});

accessClose.addEventListener("click", tutupModalAkses);
accessModal.addEventListener("click", (e) => {
    if (e.target === accessModal) tutupModalAkses();
});

toggleCodeVisibility.addEventListener("click", () => {
    const isHidden = accessCodeInput.type === "password";
    accessCodeInput.type = isHidden ? "text" : "password";
    toggleCodeVisibility.textContent = isHidden ? "🙈" : "👁️";
});

accessForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputKode = accessCodeInput.value.trim().toUpperCase();
    const targetKode = KODE_AKSES_PREVIEW.trim().toUpperCase();

    if (inputKode === targetKode) {
        sessionStorage.setItem("edufair-unlocked", "true");
        tutupModalAkses();
        terapkanModeTampilan(true);
    } else {
        accessError.textContent = "Kode tidak sesuai. Silakan coba lagi.";
        const modalCard = accessModal.querySelector(".modal-card");
        modalCard.classList.remove("shake");
        void modalCard.offsetWidth;
        modalCard.classList.add("shake");
        accessCodeInput.select();
    }
});

// ========================
// MENU MOBILE (ANIMASI GARIS TIGA -> X)
// ========================
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.getElementById("navLinks");
const navAnchors = document.querySelectorAll(".nav-links a");

function tutupMenuMobile() {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("active");
}

mobileMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !navLinks.classList.contains("active");
    mobileMenu.classList.toggle("open", willOpen);
    mobileMenu.setAttribute("aria-expanded", String(willOpen));
    navLinks.classList.toggle("active", willOpen);
});

navAnchors.forEach(a => {
    a.addEventListener("click", tutupMenuMobile);
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar") && navLinks.classList.contains("active")) {
        tutupMenuMobile();
    }
});

// ========================
// DAFTAR KAMPUS, FAVORIT & MODAL DETAIL
// ========================
const kampusContainer = document.getElementById("kampusContainer");
const searchInput = document.getElementById("searchKampus");
const filterSelect = document.getElementById("filterKategori");
const btnFavOnly = document.getElementById("btnFavOnly");
const favCountEl = document.getElementById("favCount");

const modalOverlay = document.getElementById("kampusModal");
const modalClose = document.getElementById("modalClose");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalCity = document.getElementById("modalCity");
const modalDesc = document.getElementById("modalDesc");
const modalMajors = document.getElementById("modalMajors");
const modalPaths = document.getElementById("modalPaths");
const modalStand = document.getElementById("modalStand");
const modalFavBtn = document.getElementById("modalFavBtn");

let favoritIds = JSON.parse(localStorage.getItem("edufair-favorit") || "[]");
let hanyaFavorit = false;
let kampusAktifModal = null;

function getTagClass(kategori) {
    if (kategori === "PTN") return "tag-blue";
    if (kategori === "PTS") return "tag-gold";
    return "tag-emerald";
}

function simpanFavorit() {
    localStorage.setItem("edufair-favorit", JSON.stringify(favoritIds));
    favCountEl.textContent = favoritIds.length;
}

function toggleFavorit(id) {
    if (favoritIds.includes(id)) {
        favoritIds = favoritIds.filter(item => item !== id);
    } else {
        favoritIds.push(id);
    }
    simpanFavorit();
    perbaruiTombolModalFav();
    filterData();
}

function perbaruiTombolModalFav() {
    if (!kampusAktifModal) return;
    const isFav = favoritIds.includes(kampusAktifModal.id);
    modalFavBtn.classList.toggle("is-fav", isFav);
    modalFavBtn.textContent = isFav ? "♥ Tersimpan di Favorit" : "♡ Simpan Favorit";
}

function tampilkanKampus(data) {
    kampusContainer.innerHTML = "";

    if (data.length === 0) {
        const pesan = hanyaFavorit
            ? "Belum ada kampus favorit yang disimpan. Klik ikon ♡ pada kartu kampus untuk menambahkannya."
            : "Kampus yang dicari belum ditemukan.";
        kampusContainer.innerHTML = `<p style="text-align:center; grid-column: 1 / -1; color: var(--text-muted); padding: 1.5rem 0;">${pesan}</p>`;
        return;
    }

    data.forEach(kampus => {
        const isFav = favoritIds.includes(kampus.id);
        const card = document.createElement("div");
        card.className = "glass-panel card kampus-card";
        card.innerHTML = `
            <div class="card-top-row">
                <span class="tag ${getTagClass(kampus.kategori)}">${kampus.kategori}</span>
                <button class="fav-btn ${isFav ? "is-fav" : ""}" type="button" title="${isFav ? "Hapus dari favorit" : "Simpan ke favorit"}" aria-label="Favorit ${kampus.nama}">
                    ${isFav ? "♥" : "♡"}
                </button>
            </div>
            <h3>${kampus.nama}</h3>
            <p><strong>Kota:</strong> ${kampus.kota}</p>
            <p style="margin-top: 0.45rem;">${kampus.deskripsi}</p>
            <div class="card-bottom-row">
                <div class="stand-loc">
                    <span>📍 ${kampus.stand}</span>
                    <span class="detail-hint">Lihat detail →</span>
                </div>
            </div>
        `;

        card.querySelector(".fav-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorit(kampus.id);
        });

        card.addEventListener("click", () => bukaModal(kampus));
        kampusContainer.appendChild(card);
    });
}

function filterData() {
    const kataKunci = searchInput.value.toLowerCase().trim();
    const kategoriTerpilih = filterSelect.value;

    const hasilFilter = daftarKampus.filter(kampus => {
        const cocokNamaKota = kampus.nama.toLowerCase().includes(kataKunci) ||
                              kampus.kota.toLowerCase().includes(kataKunci);
        const cocokJurusan = kampus.jurusan.some(j => j.toLowerCase().includes(kataKunci));
        const cocokKategori = kategoriTerpilih === "semua" || kampus.kategori === kategoriTerpilih;
        const cocokFavorit = !hanyaFavorit || favoritIds.includes(kampus.id);

        return (cocokNamaKota || cocokJurusan) && cocokKategori && cocokFavorit;
    });

    tampilkanKampus(hasilFilter);
}

searchInput.addEventListener("input", filterData);
filterSelect.addEventListener("change", filterData);
btnFavOnly.addEventListener("click", () => {
    hanyaFavorit = !hanyaFavorit;
    btnFavOnly.classList.toggle("active", hanyaFavorit);
    filterData();
});

function bukaModal(kampus) {
    kampusAktifModal = kampus;
    modalBadge.className = `tag ${getTagClass(kampus.kategori)}`;
    modalBadge.textContent = kampus.kategori;
    modalTitle.textContent = kampus.nama;
    modalCity.textContent = `Kota: ${kampus.kota}`;
    modalDesc.textContent = kampus.deskripsi;
    modalPaths.textContent = kampus.jalur;
    modalStand.textContent = `📍 Lokasi: ${kampus.stand}`;

    modalMajors.innerHTML = "";
    kampus.jurusan.forEach(jur => {
        const li = document.createElement("li");
        li.textContent = jur;
        modalMajors.appendChild(li);
    });

    perbaruiTombolModalFav();
    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function tutupModal() {
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    kampusAktifModal = null;
}

modalClose.addEventListener("click", tutupModal);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) tutupModal();
});
modalFavBtn.addEventListener("click", () => {
    if (kampusAktifModal) toggleFavorit(kampusAktifModal.id);
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (modalOverlay.classList.contains("open")) tutupModal();
        if (accessModal.classList.contains("open")) tutupModalAkses();
        if (navLinks.classList.contains("active")) tutupMenuMobile();
    }
});

// ========================
// FAQ ACCORDION
// ========================
document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const answer = item.querySelector(".faq-answer");
        const isOpen = item.classList.contains("open");

        document.querySelectorAll(".faq-item.open").forEach(openItem => {
            openItem.classList.remove("open");
            openItem.querySelector(".faq-answer").style.maxHeight = null;
        });

        if (!isOpen) {
            item.classList.add("open");
            answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
    });
});

// ========================
// SCROLL REVEAL, ACTIVE LINK & BACK TO TOP
// ========================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

const backToTop = document.getElementById("backToTop");
const allSections = document.querySelectorAll("header[id], section[id]");

function perbaruiLinkAktif() {
    let current = "";
    allSections.forEach(sec => {
        if (sec.offsetParent === null) return;
        const top = sec.offsetTop - 140;
        if (window.scrollY >= top) current = sec.getAttribute("id");
    });
    navAnchors.forEach(a => {
        a.classList.toggle("active-link", a.getAttribute("href") === `#${current}`);
    });
}

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 360);
    perbaruiLinkAktif();
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========================
// MODE TERANG / GELAP
// ========================
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("edufair-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("edufair-theme", isDark ? "dark" : "light");
});

// Inisialisasi awal
renderKepanitiaan();
simpanFavorit();
tampilkanKampus(daftarKampus);
terapkanModeTampilan(isEventUnlocked);

