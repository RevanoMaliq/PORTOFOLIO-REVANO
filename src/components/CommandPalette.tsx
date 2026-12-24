"use client"

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useMemo, useRef, useState } from "react"
import { profile, projects, socials } from "@/data/portfolio"
import { navLinks } from "./Navbar"

type Cmd = { label: string; hint: string; run: () => void }

export default function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [q, setQ] = useState("")
  const [idx, setIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  const commands: Cmd[] = useMemo(
    () => [
      ...navLinks.map((l) => ({ label: l.label, hint: "Navigasi", run: () => go(l.id) })),
      ...projects.map((p) => ({ label: p.title, hint: "Proyek", run: () => go("work") })),
      {
        label: "Ganti tema terang / gelap",
        hint: "Aksi",
        run: () => {
          const d = !document.documentElement.classList.contains("dark")
          document.documentElement.classList.toggle("dark", d)
          localStorage.setItem("theme", d ? "dark" : "light")
        },
      },
      { label: "Salin alamat email", hint: "Aksi", run: () => navigator.clipboard.writeText(profile.email) },
      ...socials.map((s) => ({ label: `Buka ${s.label}`, hint: "Sosial", run: () => window.open(s.href, "_blank", "noopener") })),
    ],
    [],
  )

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen(!open)
      }
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, setOpen])

  useEffect(() => {
    if (open) {
      setQ("")
      setIdx(0)
      setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  const exec = (c?: Cmd) => {
    if (!c) return
    setOpen(false)
    setTimeout(c.run, 120)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
          <motion.div
            role="dialog"
            aria-label="Command palette"
            initial={{ scale: 0.96, y: -10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <svg className="size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  setIdx(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") (e.preventDefault(), setIdx((i) => Math.min(i + 1, filtered.length - 1)))
                  if (e.key === "ArrowUp") (e.preventDefault(), setIdx((i) => Math.max(i - 1, 0)))
                  if (e.key === "Enter") exec(filtered[idx])
                }}
                placeholder="Ketik perintah atau cari…"
                className="w-full bg-transparent py-4 outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Tidak ada hasil.</li>}
              {filtered.map((c, i) => (
                <li key={c.label}>
                  <button
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => exec(c)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === idx ? "bg-surface-2 text-ink" : "text-muted"}`}
                  >
                    {c.label}
                    <span className="font-mono text-[10px] uppercase tracking-wider">{c.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
