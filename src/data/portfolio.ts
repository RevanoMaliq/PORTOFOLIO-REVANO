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
  cv: "", // contoh: "/cv-revano-maliq.pdf"
  siteUrl: "https://revanomaliq.dev",
}

export const socials = [
  { label: "GitHub", href: "https://github.com/revanomaliq", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/revano-maliq", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/revanomaliq", icon: "instagram" },
  { label: "X", href: "https://x.com/", icon: "x" },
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
    image: "/image/smile-it-center.PNG",
    hue: 18,
    featured: true,
  },
  {
    title: "Lumen Design System",
    year: "2025",
    category: "Design",
    summary: "Design system dan library komponen untuk tim produk.",
    description:
      "Kumpulan token, komponen Figma, dan paket React yang menjaga konsistensi tampilan di beberapa produk sekaligus.",
    role: "UI/UX · Frontend",
    stack: ["Figma", "React", "TypeScript"],
    hue: 250,
    live: "#",
    featured: true,
  },
  {
    title: "Ruang Kelas",
    year: "2025",
    category: "Web App",
    summary: "Platform belajar online dengan kuis dan progress tracker.",
    description:
      "LMS ringan untuk bimbel: kelas, materi video, kuis otomatis, dan dashboard progres siswa untuk orang tua.",
    role: "Arsitek · Backend",
    stack: ["Laravel", "MySQL", "React"],
    hue: 150,
    repo: "#",
  },
  {
    title: "Kopi Senja",
    year: "2024",
    category: "Website",
    summary: "Company profile & menu digital untuk coffee shop lokal.",
    description:
      "Website company profile dengan menu QR, reservasi meja, dan halaman promo yang bisa diubah sendiri oleh pemilik.",
    role: "Desain · Frontend",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    hue: 35,
    live: "#",
  },
  {
    title: "Deployr CLI",
    year: "2024",
    category: "Tool",
    summary: "CLI kecil untuk deploy aplikasi Node ke VPS dalam satu perintah.",
    description:
      "Tool command line yang menyiapkan Docker, Nginx, dan SSL otomatis. Dipakai untuk mempercepat deploy proyek klien.",
    role: "Solo project",
    stack: ["Go", "Docker", "Nginx", "Linux"],
    hue: 200,
    repo: "#",
  },
  {
    title: "Pantau API",
    year: "2023",
    category: "Tool",
    summary: "Monitoring uptime API dengan notifikasi Telegram.",
    description:
      "Mengecek endpoint secara berkala, menyimpan riwayat respons, dan mengirim notifikasi saat layanan down.",
    role: "Backend",
    stack: ["Node.js", "Express", "MongoDB"],
    hue: 320,
    repo: "#",
  },
]
