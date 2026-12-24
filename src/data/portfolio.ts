/**
 * ============================================================
 *  SEMUA ISI WEBSITE ADA DI FILE INI.
 *  Ganti teks, link, pengalaman, dan proyek di bawah sesuai data kamu.
 *  Tidak perlu menyentuh komponen lain.
 * ============================================================
 */

export const profile = {
  name: "Revano Maliq Reynanda",
  shortName: "Reno",
  initials: "RM",
  // Peran yang berganti-ganti di hero
  roles: ["Full-Stack Developer", "UI/UX Designer", "Software Architect", "AI Enthusiast"],
  headline: "Saya merancang dan membangun produk digital yang cepat, rapi, dan enak dipakai.",
  bio: [
    "Saya developer yang suka menjembatani desain dan engineering. Dari wireframe di Figma sampai API yang di-deploy di server, saya senang memegang produk dari ujung ke ujung.",
    "Fokus saya ada di arsitektur yang mudah dirawat, antarmuka yang terasa ringan, dan detail kecil yang membuat pengguna betah.",
  ],
  location: "Indonesia",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  email: "revanomaliqreynanda@gmail.com",
  available: true,
  availabilityText: "Terbuka untuk proyek & kerja penuh waktu",
  // Taruh foto di /public/images/profile.jpg lalu isi path-nya. Kosongkan untuk memakai inisial.
  photo: "",
  cv: "", // contoh: "/cv-revano-maliq.pdf"
  siteUrl: "https://revanomaliq.dev",
}

export const socials = [
  { label: "GitHub", href: "https://github.com/revanomaliq", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "X", href: "https://x.com/", icon: "x" },
] as const

export const stats = [
  { value: 3, suffix: "+", label: "Tahun ngoding" },
  { value: 20, suffix: "+", label: "Proyek selesai" },
  { value: 12, suffix: "", label: "Klien puas" },
]

export const now = {
  building: "Design system internal berbasis Next.js",
  learning: "Rust & arsitektur event-driven",
  listening: "Lo-fi & city pop",
}

export const services = [
  {
    title: "Web Development",
    desc: "Aplikasi web full-stack dengan Next.js, Node.js, dan database relasional. Cepat, aman, SEO-ready.",
  },
  {
    title: "UI/UX Design",
    desc: "Riset singkat, wireframe, prototipe interaktif, sampai design system yang konsisten.",
  },
  {
    title: "System Architecture",
    desc: "Merancang struktur aplikasi, API, dan infrastruktur yang siap tumbuh bersama bisnis.",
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
    company: "Nama Perusahaan",
    role: "Frontend Developer Intern",
    period: "2023 — 2024",
    type: "Hybrid",
    summary: "Mengembangkan fitur dashboard internal bersama tim produk.",
    points: [
      "Mengubah desain Figma menjadi komponen React yang reusable.",
      "Memangkas waktu muat halaman utama sekitar 40%.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    company: "Organisasi Kampus",
    role: "UI/UX & Web Lead",
    period: "2022 — 2023",
    type: "On-site",
    summary: "Memimpin desain dan pembuatan website resmi organisasi.",
    points: [
      "Menyusun design system sederhana untuk seluruh materi digital.",
      "Mengkoordinasi 4 anggota tim dari desain sampai rilis.",
    ],
    stack: ["Figma", "Laravel", "MySQL"],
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
    title: "Kasirku",
    year: "2026",
    category: "Web App",
    summary: "Aplikasi kasir & stok untuk UMKM dengan laporan real-time.",
    description:
      "Point of sale berbasis web dengan manajemen stok, multi-cabang, dan laporan penjualan harian. Dibangun mobile-first agar bisa dipakai di tablet kasir.",
    role: "Full-stack · Desain UI",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    hue: 18,
    live: "#",
    repo: "#",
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
