// ==================== 1. DARK / LIGHT MODE TOGGLE ====================
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

// Cek preferensi tema tersimpan
if (localStorage.getItem('theme') === 'dark') {
    htmlEl.classList.add('dark');
}

themeToggleBtn.addEventListener('click', () => {
    htmlEl.classList.toggle('dark');
    const isDark = htmlEl.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ==================== 2. COPY EMAIL TO CLIPBOARD ====================
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailText = document.getElementById('copy-email-text');

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
        const email = copyEmailBtn.getAttribute('data-email');
        navigator.clipboard.writeText(email).then(() => {
            const originalText = copyEmailText.textContent;
            copyEmailText.textContent = 'Email berhasil disalin!';
            setTimeout(() => {
                copyEmailText.textContent = originalText;
            }, 2000);
        });
    });
}

// ==================== 3. MODAL LIGHTBOX SERTIFIKAT ====================
const certModal = document.getElementById('cert-modal');
const certModalImg = document.getElementById('cert-modal-img');
const certModalTitle = document.getElementById('cert-modal-title');
const closeCertModalBtn = document.getElementById('close-cert-modal');

function openCertModal(imgSrc, title) {
    certModalImg.src = imgSrc;
    certModalTitle.textContent = title;
    certModal.classList.remove('hidden');
    certModal.classList.add('flex');
}

closeCertModalBtn.addEventListener('click', () => {
    certModal.classList.add('hidden');
    certModal.classList.remove('flex');
});

certModal.addEventListener('click', (e) => {
    if (e.target === certModal) {
        certModal.classList.add('hidden');
        certModal.classList.remove('flex');
    }
});

// ==================== 4. TOGGLE BAHASA (ID / EN) ====================
const langToggleBtn = document.getElementById('lang-toggle');
let currentLang = 'id';

const translations = {
    id: {
        nav_home: 'Beranda',
        nav_profile: 'Profil',
        nav_projects: 'Proyek',
        nav_certs: 'Sertifikat',
        hero_desc: 'Membangun Aplikasi Web Yang Terstruktur, Aman, Dan Skalabel Dengan Fondasi Sistem Backend Yang Andal Menggunakan PHP, Laravel, Dan MySQL',
        profile_title: 'Profile',
        profile_bio: 'Mahasiswa Rekayasa Perangkat Lunak tersertifikasi Junior Web Developer (BNSP) yang berfokus pada web development. Terbiasa mengasah skill lewat proyek kuliah dan personal, adaptif memanfaatkan AI, serta memiliki komunikasi dan teamwork yang baik. Saat ini saya terbuka untuk peluang magang dan siap berkontribusi bersama tim Anda.',
        edu_title: 'Education',
        skill_title: 'Skill',
        contact_title: 'Contact',
        copy_hint: 'Klik untuk salin',
        projects_title: 'Proyek',
        proj1_desc: 'Aplikasi manajemen operasional kafe dan penyewaan gim dengan autentikasi multi-peran, manajemen katalog menu, laporan pendapatan harian, serta otomatisasi kalkulasi slip gaji staf.',
        proj2_desc: 'Sistem pemesanan tiket playground secara real-time berdasarkan kategori wahana dan durasi paket waktu, dilengkapi REST API untuk validasi kuota dan pencegahan bentrok jadwal.',
        proj3_desc: 'Media pembelajaran interaktif berbasis 3D yang memperkenalkan 5 sektor industri pertanian inovatif dengan alur interaksi pengguna dan prototipe antarmuka terstruktur.',
        proj4_desc: 'Pengolahan 2.930 data properti menggunakan alur CRISP-DM (Regresi Linear, Decision Tree, K-Means) yang disajikan dalam bentuk laporan web statis HTML5 & CSS3 interaktif.',
        view_source: 'Lihat Sumber Proyek',
        certs_title: 'Sertifikat',
        certs_subtitle: 'Dokumentasi sertifikasi kompetensi, prestasi kompetisi, serta kegiatan lainnya.',
        view_cert: 'Lihat Sertifikat',
        floating_cv: 'Lihat CV',
    },
    en: {
        nav_home: 'Home',
        nav_profile: 'Profile',
        nav_projects: 'Projects',
        nav_certs: 'Certificates',
        hero_desc: 'Building Structured, Secure, and Scalable Web Applications Powered by Reliable PHP, Laravel, and MySQL Backend Systems',
        profile_title: 'Profile',
        profile_bio: 'Software Engineering student certified as a Junior Web Developer (BNSP) focusing on web development. Experienced through academic and personal projects, adaptable in leveraging AI, with strong communication and teamwork skills. Currently open for internship opportunities.',
        edu_title: 'Education',
        skill_title: 'Skills',
        contact_title: 'Contact',
        copy_hint: 'Click to copy',
        projects_title: 'Projects',
        proj1_desc: 'Integrated cafe and game rental operations management app featuring multi-role authentication, menu catalog management, daily revenue reports, and automated staff payslip calculation.',
        proj2_desc: 'Real-time playground ticket reservation system based on ride categories and time packages, equipped with a REST API for dynamic quota validation and double-booking prevention.',
        proj3_desc: '3D-based interactive learning media introducing 5 innovative agricultural industry sectors with structured user interaction flows and interface prototypes.',
        proj4_desc: 'Processed 2,930 property records using the CRISP-DM workflow (Linear Regression, Decision Tree, K-Means) presented as an interactive HTML5 & CSS3 static web report.',
        view_source: 'View Project Source',
        view: 'View Project',
        certs_title: 'Certificates',
        certs_subtitle: 'Documentation of competency certifications, competition awards, and other credentials.',
        view_cert: 'View Certificate',
        floating_cv: 'View Resume',
    }
};

langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    langToggleBtn.textContent = currentLang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
});

function filterCerts(category, activeBtn) {
    // Atur gaya tombol aktif
    document.querySelectorAll('.cert-filter-btn').forEach(btn => {
        btn.classList.remove('bg-[#065F46]', 'text-white');
        btn.classList.add('border-2', 'border-[#065F46]', 'dark:border-[#34D399]');
    });

    activeBtn.classList.remove('border-2', 'border-[#065F46]', 'dark:border-[#34D399]');
    activeBtn.classList.add('bg-[#065F46]', 'text-white');

    // Tampilkan/sembunyikan kartu sertifikat sesuai kategori
    document.querySelectorAll('.cert-card').forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}