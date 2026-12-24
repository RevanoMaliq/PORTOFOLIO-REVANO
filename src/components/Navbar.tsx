"use client"

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react"
import { useEffect, useState } from "react"
import { profile } from "@/data/portfolio"

export const navLinks = [
  { id: "about", label: "Tentang" },
  { id: "experience", label: "Pengalaman" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Karya" },
  { id: "contact", label: "Kontak" },
]

export function useTheme() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
    const obs = new MutationObserver(() => setDark(document.documentElement.classList.contains("dark")))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => obs.disconnect()
  }, [])
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark")
    const apply = () => {
      document.documentElement.classList.toggle("dark", next)
      localStorage.setItem("theme", next ? "dark" : "light")
    }
    // Transisi halus memakai View Transitions API bila tersedia
    const d = document as Document & { startViewTransition?: (cb: () => void) => void }
    if (d.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(apply)
    else apply()
  }
  return { dark, toggle }
}

function LocalClock() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone, hour12: false })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const t = setInterval(tick, 15_000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="font-mono text-xs tabular-nums text-muted" suppressHydrationWarning>
      {time} {profile.timezoneLabel}
    </span>
  )
}

export function ThemeButton() {
  const { dark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      className="grid size-9 cursor-pointer place-items-center rounded-full border border-line text-ink transition hover:border-ink"
    >
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        )}
      </svg>
    </button>
  )
}

export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s))
    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent" />
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-500 md:px-4 ${
            scrolled ? "border-line bg-bg/75 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.15)] backdrop-blur-xl" : "border-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Kembali ke atas">
            <span className="grid size-9 place-items-center rounded-xl bg-ink font-display text-sm font-bold text-bg transition-transform group-hover:-rotate-6">
              {profile.initials}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-sm font-semibold">{profile.name}</span>
              <LocalClock />
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === l.id ? "text-ink" : "text-muted hover:text-ink"}`}>
                  {active === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-surface-2" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPalette}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted transition hover:border-ink hover:text-ink md:flex"
            >
              Cari
              <kbd className="rounded border border-line px-1.5 font-mono text-[10px]">⌘K</kbd>
            </button>
            <ThemeButton />
            <a href="#contact" className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition hover:bg-accent hover:text-accent-ink sm:block">
              Hubungi
            </a>
            <button onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open} className="grid size-9 cursor-pointer place-items-center rounded-full border border-line lg:hidden">
              <div className="relative h-3 w-4">
                <span className={`absolute left-0 h-0.5 w-4 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-4 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </div>
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="mx-auto mt-2 max-w-6xl rounded-2xl border border-line bg-bg/95 p-2 backdrop-blur-xl lg:hidden"
            >
              {navLinks.map((l, i) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3 font-display text-2xl hover:bg-surface-2">
                  {l.label}
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
