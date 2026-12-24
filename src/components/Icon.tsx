import {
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
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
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
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Laravel: siLaravel,
  Go: siGo,
  Prisma: siPrisma,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Docker: siDocker,
  Nginx: siNginx,
  Linux: siLinux,
  Figma: siFigma,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Vercel: siVercel,
  Python: siPython,
  github: siGithub,
  instagram: siInstagram,
  x: siX,
  linkedin: {
    title: "LinkedIn",
    hex: "0A66C2",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
}

export function TechIcon({ name, className = "size-5", colored = false }: { name: string; className?: string; colored?: boolean }) {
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
