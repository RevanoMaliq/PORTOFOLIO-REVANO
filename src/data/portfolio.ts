/**
 * ============================================================
 *  SEMUA ISI WEBSITE ADA DI FILE INI.
 *  Ganti teks, link, pengalaman, dan proyek di bawah sesuai data kamu.
 *  Tidak perlu menyentuh komponen lain.
 * ============================================================
 */

export const profile = {
  name: "Revano Maliq Reynanda",
  shortName: "Revano",
  initials: "RM",
  // Peran yang berganti-ganti di hero
  roles: ["Full-Stack Developer", "UI/UX Designer", "Software Architect", "AI Enthusiast"],
  headline: "Beyond the code, engineering better solutions.",
  bio: [
    "Saya Revano, profesional di bidang teknologi informasi dengan fokus pada pengembangan aplikasi web, infrastruktur IT, otomasi bisnis, dan integrasi sistem digital. Saya memiliki ketertarikan dalam mengubah permasalahan operasional menjadi solusi teknologi yang efektif, terstruktur, dan berkelanjutan.",
    "Saya percaya bahwa teknologi yang baik bukan hanya tentang bagaimana sebuah sistem dibangun, tetapi bagaimana sistem tersebut memberikan nilai, meningkatkan produktivitas, dan mempermudah pekerjaan manusia. Saya terus mengeksplorasi perkembangan Artificial Intelligence dan teknologi modern untuk menciptakan solusi yang lebih cerdas dan efisien.",
  ],
  location: "Indonesia, Surabaya",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  email: "revanomaliqreynanda@gmail.com",
  available: true,
  availabilityText: "Terbuka untuk proyek & kerja penuh waktu",
  // Taruh foto di /public/images/profile.jpg lalu isi path-nya. Kosongkan untuk memakai inisial.
  photo: "/image/profile.jpg",
  // File PDF ada di folder public. Kosongkan ("") untuk menyembunyikan tombol Unduh CV.
  cv: "/cv-revano-maliq-reynanda.pdf",
  siteUrl: "https://revanomaliq.dev",
}

export const socials = [
  { label: "GitHub", href: "https://github.com/revanomaliq", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/revano-maliq", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/revanomaliq", icon: "instagram" },
  { label: "X", href: "https://x.com/Revanomaliq", icon: "x" },
] as const

export const stats = [
  { value: 3, suffix: "+", label: "Tahun ngoding" },
  { value: 20, suffix: "+", label: "Proyek selesai" },
  { value: 12, suffix: "", label: "Klien puas" },
]

export const now = {
  building: "Smile IT Center untuk Pusat internal IT di CV Smile Island Digital Printing",
  learning: "AI AGENT Data Analyst Internal CV Smile Island Digital Printing",
  listening: "Negoro Angin - Muslih Fvnky",
}

export const services = [
  {
    title: "Web Development",
    desc: "Aplikasi web full-stack, aplikasi web yang modern, responsif, aman, dan terintegrasi untuk mendukung kebutuhan bisnis dan operasional.",
  },
  {
    title: "Network & Infrastructure",
    desc: "Perancangan dan pengelolaan jaringan, server, VPN, serta infrastruktur IT yang stabil, aman, dan efisien.",
  },
  {
    title: "AI Agent & Automation",
    desc: "Pengembangan dan integrasi AI Agent untuk otomasi alur kerja, optimalisasi proses bisnis, dan peningkatan produktivitas.",
  },
]

export type Experience = {
  company: string
  role: string
  period: string
  type: string
  summary: string
  points: string[]
  stack: string[]
}

export const experiences: Experience[] = [
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "2024 — Sekarang",
    type: "Remote",
    summary: "Membangun aplikasi web custom untuk UMKM dan startup.",
    points: [
      "Menerjemahkan kebutuhan bisnis menjadi arsitektur dan alur aplikasi.",
      "Membangun dashboard, landing page, dan REST API end-to-end.",
      "Deploy dan merawat aplikasi di VPS Linux dengan Docker & Nginx.",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    company: "CV Smile Island Digital Printing",
    role: "Senior IT Support",
    period: "Sept 2026 - Sekarang",
    type: "Full Time",
    summary: "Mengelola infrastruktur IT, jaringan lintas cabang, serta mengembangkan solusi digital untuk mendukung efisiensi operasional perusahaan.",
    points: [
      "Mengelola jaringan berbasis MikroTik, server, VPN, dan konektivitas pada 2 kantor utama serta 2 subcabang.",
      "Menangani maintenance dan troubleshooting hardware, software, CCTV, serta perangkat produksi percetakan.",
      "Mengembangkan Smile IT Center sebagai sistem terpusat untuk administrasi, inventaris, dokumentasi, dan layanan IT.",
      "Merancang AI Agent untuk otomasi dan analisis data internal perusahaan."
    ],
    stack: ["MikroTik", "Networking", "VPN", "Server Program ERP", "Laravel", "MySQL", "AI Agent"],
  },
  {
    company: "UPN Veteran Jawa Timur",
    role: "Team Leader KKN",
    period: "2025",
    type: "Indonesia, Jawa Timur, Surabaya",
    summary: "Memimpin tim lintas disiplin dalam perencanaan dan pelaksanaan program pengabdian masyarakat.",
    points: [
      "Mengkoordinasikan anggota tim, pembagian tanggung jawab, dan timeline program kerja.",
      "Menjalin komunikasi dengan dosen pembimbing, perangkat desa, dan masyarakat.",
      "Mengelola perencanaan anggaran serta menyelesaikan kendala operasional selama pelaksanaan program.",
    ],
    stack: ["Leadership", "Project Management", "Communication", "Problem Solving"],
  },
  {
    company: "Universiti Malaysia Pahang Al-Sultan Abdullah",
    role: "International Exchange Student",
    period: "2024 — 2025",
    type: "Malaysia",
    summary: "Mengikuti program pertukaran mahasiswa internasional untuk memperluas kompetensi teknologi dan pengalaman akademik global.",
    points: [
      "Mendalami Web Development, Cyber Security, dan IT Project Management.",
      "Mengembangkan kemampuan komunikasi dan adaptasi dalam lingkungan akademik multikultural.",
      "Memperluas wawasan teknologi serta relasi dengan mahasiswa dan akademisi internasional.",
    ],
    stack: ["Web Development", "Cyber Security", "IT Project Management", "Cross-cultural Communication"],
  },
]

export const stack = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Laravel", "Go", "Prisma"],
  },
  {
    group: "Data & Infra",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Nginx", "Linux"],
  },
  {
    group: "Design & Tools",
    items: ["Figma", "Git", "GitHub", "Postman", "Vercel"],
  },
]

export type Project = {
  title: string
  year: string
  category: "Web App" | "Website" | "Design" | "Tool"
  summary: string
  description: string
  role: string
  stack: string[]
  // Ganti dengan gambar di /public/images/... (kosongkan untuk cover otomatis)
  image?: string
  // Warna cover otomatis jika tidak ada gambar
  hue: number
  live?: string
  repo?: string
  featured?: boolean
}

export const projects: Project[] = [
    {
    title: "Smile IT Center",
    year: "2026",
    category: "Web App",
    summary: "Web internal untuk merapikan urusan IT kantor.",
    description: "Platform manajemen IT terintegrasi yang dikembangkan untuk Smile Island Digital Printing guna memusatkan pengelolaan inventaris perangkat, dokumentasi jaringan, ticketing, maintenance, dan pelaporan aktivitas IT. Sistem ini dirancang untuk menyederhanakan pekerjaan operasional, meningkatkan efisiensi, serta mendukung pengelolaan infrastruktur IT di empat lokasi perusahaan.",
    role: "Full-stack",
    stack: ["Laravel", "MySQL", "PHP", "Tailwind CSS", "JavaScript"],
    image: "/image/smile-it-center.png",
    hue: 18,
    featured: true,
  },
  {
    title: "Smile Island Digital Printing",
    year: "2026",
    category: "Web App",
    summary: "Toko online percetakan, dari hitung harga sampai pantau produksi.",
    description:
      "Website pemesanan cetak untuk Smile Island Digital Printing. Pelanggan memilih bahan, ukuran, dan finishing dengan harga yang terhitung otomatis, mengunggah file desain, lalu menyetujui proof sebelum dicetak. Tim internal mengelola pesanan, antrean produksi, stok, dan laporan penjualan dua cabang dari satu panel admin. Tampilan memakai data contoh.",
    role: "Full-stack",
    stack: ["Laravel", "MySQL", "PHP", "Tailwind CSS", "Alpine.js"],
    image: "/image/smile-island.jpg",
    hue: 330,
  },
  {
    title: "Laundry Kilat",
    year: "2026",
    category: "Web App",
    summary: "Sistem laundry antar-jemput untuk banyak cabang.",
    description:
      "Proyek demo platform laundry. Pelanggan memesan dalam tiga langkah tanpa membuat akun dan melacak cuciannya. Owner, kasir, operator, dan kurir punya halaman masing-masing untuk laporan, transaksi kasir, antrean kerja, dan tugas antar-jemput. Semua cabang dan angka di tampilan adalah data contoh.",
    role: "Full-stack",
    stack: ["Laravel", "MySQL", "PHP", "Tailwind CSS", "Alpine.js"],
    image: "/image/laundry-kilat.jpg",
    hue: 225,
  },
  {
    title: "Kopiin",
    year: "2026",
    category: "Website",
    summary: "Toko online kopi Nusantara lengkap dengan panel admin.",
    description:
      "Proyek demo toko online kopi yang dibuat dengan PHP tanpa framework. Pembeli bisa mencari dan memfilter produk, memilih ukuran dan gilingan, memakai kupon, checkout tanpa akun, lalu melacak pesanan. Admin mengelola produk, stok, pesanan, verifikasi pembayaran, dan ulasan. Produk di tampilan adalah data contoh.",
    role: "Full-stack",
    stack: ["PHP", "MySQL", "JavaScript"],
    image: "/image/kopiin.jpg",
    hue: 28,
  },
  {
    title: "Apex Garage",
    year: "2026",
    category: "Website",
    summary: "Website pemesanan jasa untuk pemain Forza Horizon 6.",
    description:
      "Website berbahasa Inggris untuk memesan jasa boosting akun game. Pelanggan mengisi formulir empat langkah, mendapat kode pesanan, lalu melihat perkembangan pesanannya. Admin mengubah status, harga, dan ulasan dari panel sendiri. Situs ini sengaja tidak pernah meminta password pelanggan.",
    role: "Full-stack",
    stack: ["PHP", "MySQL", "JavaScript"],
    image: "/image/apex-garage.jpg",
    hue: 12,
  },
  {
    title: "Roti In Tjwan Bo",
    year: "2026",
    category: "Website",
    summary: "Prototipe website pemesanan untuk toko roti legendaris Surabaya.",
    description:
      "Prototipe independen, bukan situs resmi Roti In Tjwan Bo. Pembeli mencari di antara 135 roti dan kue, menyusun snack box sesuai anggaran, lalu memilih toko dan jam ambil tanpa membuat akun. Petugas toko punya panel untuk pesanan, lembar produksi, stok, harga, dan laporan. Pesanan di situs ini hanya contoh dan tidak sampai ke toko.",
    role: "Full-stack",
    stack: ["Laravel", "SQLite", "PHP", "JavaScript"],
    image: "/image/roti-in.jpg",
    hue: 350,
    live: "https://rotiin.my.id",
  },
  {
    title: "HOHO Coffee",
    year: "2026",
    category: "Website",
    summary: "Prototipe web pemesanan untuk kedai kopi dengan tiga gerai di Surabaya.",
    description:
      "Prototipe independen, bukan situs resmi HOHO Coffee. Pembeli meracik minuman, lalu memilih ambil di gerai, diantar, atau minum di meja lewat kode QR, tanpa mendaftar. Ada juga pesan bareng dengan tagihan terbagi per orang dan kartu setia. Gerai punya papan barista, kasir, pengaturan menu, dan laporan penjualan. Pesanan dan pembayarannya hanya simulasi.",
    role: "Full-stack",
    stack: ["Laravel", "React", "TypeScript", "SQLite", "PHP"],
    image: "/image/hoho-coffee.jpg",
    hue: 110,
  },
]
