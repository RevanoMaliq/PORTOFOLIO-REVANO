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
  // Daftar fitur per pengguna, tampil di detail proyek
  details?: { title: string; items: string[] }[]
  role: string
  stack: string[]
  // Screenshot polos di /public/image/... Bingkai macOS digambar otomatis (kosongkan untuk cover otomatis)
  image?: string
  // Screenshot polos dashboard admin. Jika diisi, detail proyek punya slide kedua
  dashboard?: string
  // Alamat di bingkai macOS. Kosongkan untuk memakai alamat `live`, atau judul proyek jika belum online
  address?: string
  // Sumber foto berlisensi yang terlihat di screenshot
  credit?: { text: string; href: string }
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
    description:
      "Aplikasi web internal yang membantu tim IT Smile Island Digital Printing mengurus perangkat, jaringan, dan laporan kerusakan di empat lokasi kerja. Semua catatan IT berada di satu tempat, sehingga kondisi perangkat mudah dipantau dan masalah lebih cepat ditangani.",
    details: [
      {
        title: "Untuk tim IT",
        items: [
          "Mencatat komputer, printer, CCTV, dan perangkat jaringan lengkap dengan lokasi, kondisi, dan riwayatnya.",
          "Menyimpan riwayat masalah beserta solusinya, sehingga kasus serupa langsung mendapat saran penanganan.",
          "Mengatur jadwal perawatan, dan jadwal berikutnya dibuat otomatis.",
          "Menyimpan password perangkat dalam bentuk terenkripsi, dan setiap kali dibuka akan tercatat.",
        ],
      },
      {
        title: "Untuk karyawan dan manajemen",
        items: [
          "Karyawan melaporkan masalah lewat formulir tanpa login, lalu mengecek statusnya dengan nomor tiket.",
          "Manajemen melihat ringkasan dan laporan tanpa bisa mengubah data.",
          "Laporan kerja tim IT bisa diunduh dalam bentuk PDF dan Excel.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["Laravel", "MySQL", "PHP", "Tailwind CSS", "JavaScript"],
    image: "/image/smile-it-center-layar.jpg",
    address: "smileit.my.id",
    hue: 18,
    featured: true,
  },
  {
    title: "Roti In Tjwan Bo",
    year: "2026",
    category: "Website",
    summary: "Prototipe website pemesanan untuk toko roti legendaris Surabaya.",
    description:
      "Website pemesanan untuk toko roti yang berdiri sejak 1935 di Surabaya. Pembeli memesan hari ini dan mengambilnya besok di toko pilihan mereka, sementara petugas menyiapkan pesanan dari satu panel. Ini prototipe independen, bukan situs resmi Roti In Tjwan Bo, dan pesanannya hanya contoh yang tidak sampai ke toko.",
    details: [
      {
        title: "Untuk pembeli",
        items: [
          "Mencari di antara 135 roti dan kue, lengkap dengan harga dan isinya.",
          "Menyusun snack box sesuai anggaran, atau memilih paket yang sudah jadi.",
          "Memilih toko, hari, dan jam ambil yang masih tersedia tanpa membuat akun.",
          "Melihat status pesanan, membatalkan, atau memesan lagi.",
        ],
      },
      {
        title: "Untuk petugas dan pemilik toko",
        items: [
          "Mengurus pesanan dari website, telepon, dan pembeli yang datang langsung di satu daftar.",
          "Melihat jumlah roti yang harus dibuat untuk besok, termasuk isi snack box.",
          "Mengatur stok, harga, jam buka, dan batas pesanan per jam.",
          "Membaca laporan penjualan dan mengunduhnya ke Excel.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["Laravel", "SQLite", "PHP", "JavaScript"],
    image: "/image/roti-in.jpg",
    dashboard: "/image/roti-in-dashboard.jpg",
    hue: 350,
    live: "https://rotiin.my.id",
  },
  {
    title: "HOHO Coffee",
    year: "2026",
    category: "Website",
    summary: "Prototipe web pemesanan untuk kedai kopi dengan tiga gerai di Surabaya.",
    description:
      "Website untuk kedai kopi dengan tiga gerai di Surabaya. Isinya halaman depan yang mengenalkan kedai, web pemesanan untuk pembeli, dan panel kerja untuk gerai. Ini prototipe independen, bukan situs resmi HOHO Coffee. Pesanan dan pembayarannya hanya simulasi.",
    details: [
      {
        title: "Untuk pembeli",
        items: [
          "Meracik minuman sendiri, dari suhu dan ukuran sampai tambahannya, dan gambarnya ikut berubah.",
          "Memilih ambil di gerai, diantar, atau minum di meja lewat kode QR, tanpa mendaftar.",
          "Memesan bareng teman lewat satu tautan, dengan tagihan yang terbagi per orang.",
          "Memantau status pesanan beserta perkiraan waktu siapnya.",
        ],
      },
      {
        title: "Untuk barista dan pemilik",
        items: [
          "Papan barista memisahkan pesanan yang baru masuk, sedang diracik, dan siap diambil.",
          "Kasir melayani pembeli yang datang langsung, dan menu yang habis cukup ditandai sekali ketuk.",
          "Menu, harga, voucher, dan jam buka tiga gerai diatur dari satu tempat.",
          "Laporan penjualan, jam ramai, dan pendapat pembeli membantu pemilik mengambil keputusan.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["Laravel", "React", "TypeScript", "SQLite", "PHP"],
    image: "/image/hoho-coffee.jpg",
    dashboard: "/image/hoho-coffee-dashboard.jpg",
    hue: 110,
    live: "https://hoho.revanomaliq.my.id",
  },
  {
    title: "Bu Rudy",
    year: "2026",
    category: "Website",
    summary: "Demo konsep web pemesanan untuk depot dan oleh-oleh khas Surabaya.",
    description:
      "Satu website untuk memesan makanan depot, oleh-oleh, nasi kotak, dan reservasi tempat. Pesanan yang sudah dibayar langsung masuk ke cabang yang mengerjakannya, dan hasilnya terkumpul di satu laporan. Ini demo konsep independen, bukan situs resmi Bu Rudy. Harga, pesanan, dan pembayarannya hanya contoh.",
    details: [
      {
        title: "Untuk pelanggan",
        items: [
          "Memesan makanan dan oleh-oleh tanpa membuat akun, dengan total harga terlihat sebelum membayar.",
          "Memilih cabang, waktu, dan cara menerima pesanan, lalu memantau statusnya.",
          "Meminta penawaran nasi kotak untuk acara, dan mengubah pembagian alamatnya tanpa mengisi ulang.",
          "Mengajukan reservasi rombongan atau harga khusus reseller.",
        ],
      },
      {
        title: "Untuk tim dan pemilik",
        items: [
          "Pesanan dari website, WhatsApp, dan telepon diurus di satu daftar.",
          "Dapur melihat jumlah porsi dan urutan memasak, sedangkan gudang memeriksa barang sebelum dikirim.",
          "Harga, stok, dan menu yang habis diatur untuk tiap cabang.",
          "Pemilik membaca penjualan per cabang, layanan, dan produk, lalu mengunduh datanya.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    image: "/image/bu-rudy.jpg",
    dashboard: "/image/bu-rudy-dashboard.jpg",
    hue: 358,
    live: "https://burudy.revanomaliq.my.id",
  },
  {
    title: "Smile Island Digital Printing",
    year: "2026",
    category: "Web App",
    summary: "Toko online percetakan, dari hitung harga sampai pantau produksi.",
    description:
      "Toko online untuk layanan cetak Smile Island Digital Printing di Surabaya. Pelanggan menghitung harga, mengirim desain, dan memantau pesanannya sendiri, sedangkan tim percetakan mengerjakan semuanya dari satu panel. Nama dan angka pada gambar adalah data contoh.",
    details: [
      {
        title: "Untuk pelanggan",
        items: [
          "Melihat harga yang langsung terhitung begitu bahan, ukuran, jumlah, dan finishing dipilih.",
          "Mengunggah file desain, lalu menyetujui contoh digitalnya sebelum produksi dimulai.",
          "Membayar lewat Midtrans, yang mendukung transfer bank, QRIS, dompet digital, dan kartu.",
          "Memantau pesanan sampai dikirim atau siap diambil di cabang.",
        ],
      },
      {
        title: "Untuk tim percetakan",
        items: [
          "Melihat pesanan yang perlu dikerjakan dan pendapatan tiap cabang di satu dashboard.",
          "Memindahkan pekerjaan di papan produksi, dari antre, cetak, finishing, pemeriksaan kualitas, sampai selesai.",
          "Mengatur harga, stok bahan, dan voucher langsung dari panel.",
          "Membagi hak akses untuk enam peran, dari pemilik sampai kasir.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["Laravel", "MySQL", "PHP", "Tailwind CSS", "Alpine.js"],
    image: "/image/smile-island-beranda.jpg",
    dashboard: "/image/smile-island-dashboard.jpg",
    hue: 330,
  },
  {
    title: "Laundry Kilat",
    year: "2026",
    category: "Web App",
    summary: "Sistem laundry antar-jemput untuk banyak cabang.",
    description:
      "Sistem untuk usaha laundry antar-jemput yang punya banyak cabang. Satu aplikasi melayani pelanggan, kasir, petugas cuci, kurir, dan pemilik, masing-masing dengan tampilan sesuai tugasnya. Ini proyek demo, jadi nama cabang dan semua angkanya adalah data contoh.",
    details: [
      {
        title: "Untuk pelanggan",
        items: [
          "Memesan dalam tiga langkah tanpa membuat akun.",
          "Melihat perkiraan harga sejak awal, dan menyetujui dulu jika harga setelah ditimbang lebih mahal.",
          "Memantau cucian dari dijemput sampai diantar kembali.",
        ],
      },
      {
        title: "Untuk pemilik dan karyawan",
        items: [
          "Pemilik memantau omzet, laba, dan hal yang perlu perhatian dari semua cabang di satu dashboard.",
          "Kasir mencatat pelanggan yang datang langsung, dan petugas cuci melihat urutan kerjanya.",
          "Kurir mendapat daftar tugas jemput dan antar, lengkap dengan bukti foto.",
          "Stok bahan, jadwal kerja, komisi, dan pengeluaran tercatat di tempat yang sama.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["Laravel", "MySQL", "PHP", "Tailwind CSS", "Alpine.js"],
    image: "/image/laundry-kilat-beranda.jpg",
    dashboard: "/image/laundry-kilat-dashboard.jpg",
    credit: {
      text: "Foto di halaman depan: \"Spin Cycle-9/365\" oleh Andreanna Moya Photography, lisensi CC BY 2.0 (creativecommons.org/licenses/by/2.0)",
      href: "https://www.flickr.com/photos/andreanna/4260820854",
    },
    hue: 225,
  },
  {
    title: "Kopiin",
    year: "2026",
    category: "Website",
    summary: "Toko online kopi Nusantara lengkap dengan panel admin.",
    description:
      "Toko online untuk menjual kopi dari berbagai daerah di Indonesia, mulai dari memilih biji sampai melacak pesanan. Dibuat dengan PHP tanpa framework, sehingga bisa dipasang di hosting biasa. Ini proyek demo, jadi produk dan pesanannya adalah data contoh.",
    details: [
      {
        title: "Untuk pembeli",
        items: [
          "Mencari kopi menurut jenis dan tingkat sangrai, lengkap dengan profil rasa dan ulasan.",
          "Memilih ukuran kemasan dan jenis gilingan.",
          "Memakai kupon, lalu membayar lewat transfer, QRIS, atau bayar di tempat, dengan atau tanpa akun.",
          "Melacak pesanan dengan kode pesanan dan email.",
        ],
      },
      {
        title: "Untuk admin toko",
        items: [
          "Melihat omzet, produk terlaris, dan stok yang menipis di satu dashboard.",
          "Memeriksa bukti pembayaran, mengubah status pesanan, dan mengisi nomor resi.",
          "Mengelola produk, kategori, kupon, dan ulasan.",
          "Mencetak invoice dan mengunduh data pesanan.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["PHP", "MySQL", "JavaScript"],
    image: "/image/kopiin.jpg",
    dashboard: "/image/kopiin-dashboard.jpg",
    hue: 28,
  },
  {
    title: "Apex Garage",
    year: "2026",
    category: "Website",
    summary: "Website pemesanan jasa untuk pemain Forza Horizon 6.",
    description:
      "Website berbahasa Inggris untuk memesan jasa boosting, yaitu menaikkan isi akun game Forza Horizon 6. Pelanggan memesan dan memantau prosesnya sendiri, sedangkan admin mengatur semuanya dari satu panel. Nama dan pesanan pada gambar dashboard adalah data contoh.",
    details: [
      {
        title: "Untuk pelanggan",
        items: [
          "Mengisi formulir empat langkah dengan ringkasan harga yang langsung terlihat.",
          "Mendapat kode pesanan untuk melihat perkembangannya kapan saja.",
          "Membaca aturan dan risiko layanan sebelum memesan.",
          "Tidak pernah diminta mengisi password akun, demi keamanan.",
        ],
      },
      {
        title: "Untuk admin",
        items: [
          "Melihat jumlah pesanan, yang sedang dikerjakan, dan nilai pesanan yang selesai.",
          "Mencari dan menyaring pesanan menurut status.",
          "Mengubah status pesanan, yang langsung terlihat oleh pelanggan.",
          "Mengatur harga, ulasan, dan info kontak tanpa mengubah kode.",
        ],
      },
    ],
    role: "Full-stack",
    stack: ["PHP", "MySQL", "JavaScript"],
    image: "/image/apex-garage.jpg",
    dashboard: "/image/apex-garage-dashboard.jpg",
    hue: 12,
  },
]
