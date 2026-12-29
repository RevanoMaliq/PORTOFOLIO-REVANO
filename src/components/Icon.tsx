import {
  siAlpinedotjs,
  siDocker,
  siExpress,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGo,
  siInstagram,
  siJavascript,
  siLaravel,
  siLinux,
  siMikrotik,
  siMongodb,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWhatsapp,
  siX,
} from "simple-icons"

type SI = { path: string; hex: string; title: string }

// Pemetaan nama teknologi -> ikon simple-icons
const map: Record<string, SI | undefined> = {
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss,
  "Alpine.js": siAlpinedotjs,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Laravel: siLaravel,
  PHP: siPhp,
  Go: siGo,
  Prisma: siPrisma,
  PostgreSQL: siPostgresql,
  SQLite: siSqlite,
  MongoDB: siMongodb,
  Docker: siDocker,
  Nginx: siNginx,
  Linux: siLinux,
  MikroTik: siMikrotik,
  Figma: siFigma,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Vercel: siVercel,
  Python: siPython,
  github: siGithub,
  instagram: siInstagram,
  x: siX,
  whatsapp: siWhatsapp,
  linkedin: {
    title: "LinkedIn",
    hex: "0A66C2",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
}

// Ikon garis untuk nama tanpa logo merek, atau yang logonya tidak terbaca di ukuran kecil (MySQL)
const lineIcons: Record<string, string> = {
  Networking: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  VPN: "M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM9 11h6v5H9zM10 11V9.5a2 2 0 0 1 4 0V11",
  "Server Program ERP": "M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4",
  MySQL: "M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3",
  "AI Agent": "M5 8h14v11H5zM12 8V4M11 4h2M9 12.5v1.5M15 12.5v1.5M2 12v3M22 12v3",
  Leadership: "M5 21V4h14l-3.5 4.5L19 13H5",
  "Project Management": "M9 4H5v17h14V4h-4M9 2.5h6v4H9zM8.5 14l2.5 2.5 4.5-5",
  Communication: "M4 4h16v12h-8l-5 4.5V16H4zM8 10h8",
  "Problem Solving": "M9 18h6M10 21.5h4M9 18c0-2.5-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5.5-3 8",
  "Web Development": "M3 4h18v16H3zM3 8.5h18M10 12l-2.5 2.5L10 17M14 12l2.5 2.5L14 17",
  "Cyber Security": "M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2",
  "IT Project Management": "M3 4h18v16H3zM8 8v8M12 8v4M16 8v6",
  "Cross-cultural Communication": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
}

export function TechIcon({ name, className = "size-5", colored = false }: { name: string; className?: string; colored?: boolean }) {
  const line = lineIcons[name]
  if (line) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={name}>
        <path d={line} />
      </svg>
    )
  }
  const icon = map[name]
  if (!icon) {
    return (
      <span className={`${className} inline-grid place-items-center rounded font-mono text-[10px] font-medium`} aria-hidden>
        {name.slice(0, 2)}
      </span>
    )
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill={colored ? `#${icon.hex}` : "currentColor"} role="img" aria-label={icon.title}>
      <path d={icon.path} />
    </svg>
  )
}
