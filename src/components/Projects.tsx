"use client"

import { AnimatePresence, motion } from "motion/react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { projects, socials, type Project } from "@/data/portfolio"
import { TechIcon } from "./Icon"
import { Arrow, Reveal, SectionHeading } from "./ui"

function Cover({ p, big = false }: { p: Project; big?: boolean }) {
  if (p.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.image} alt={p.title} className="size-full object-cover transition duration-700 group-hover:scale-[1.04]" />
  }
  // Cover otomatis: gradasi + mockup browser sederhana
  return (
    <div
      className="relative size-full overflow-hidden transition duration-700 group-hover:scale-[1.04]"
      style={{ background: `radial-gradient(120% 120% at 0% 0%, hsl(${p.hue} 95% 64%), hsl(${(p.hue + 22) % 360} 75% 42%) 55%, hsl(${(p.hue + 30) % 360} 55% 10%))` }}
    >
      <div className="bg-grid absolute inset-0 opacity-40 mix-blend-overlay" />
      <div className={`absolute left-[10%] right-[10%] rounded-t-xl border border-white/25 bg-white/10 backdrop-blur-sm ${big ? "bottom-0 top-[18%]" : "bottom-0 top-[22%]"}`}>
        <div className="flex gap-1.5 border-b border-white/20 px-3 py-2.5">
          <span className="size-2 rounded-full bg-white/60" />
          <span className="size-2 rounded-full bg-white/40" />
          <span className="size-2 rounded-full bg-white/30" />
        </div>
        <div className="space-y-2.5 p-4">
          <div className="h-3 w-1/2 rounded-full bg-white/70" />
          <div className="h-2 w-3/4 rounded-full bg-white/35" />
          <div className="h-2 w-2/3 rounded-full bg-white/35" />
          <div className="grid grid-cols-3 gap-2 pt-3">
            <div className="h-12 rounded-lg bg-white/20" />
            <div className="h-12 rounded-lg bg-white/25" />
            <div className="h-12 rounded-lg bg-white/15" />
          </div>
        </div>
      </div>
      <span className="absolute left-5 top-4 font-display text-sm font-semibold text-white/90">{p.title}</span>
    </div>
  )
}

function Card({ p, i, onOpen, featured }: { p: Project; i: number; onOpen: () => void; featured?: boolean }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className={featured ? "md:col-span-2" : ""}>
      <button onClick={onOpen} className="group block w-full cursor-pointer text-left">
        <div className={`relative overflow-hidden rounded-3xl border border-line bg-surface-2 ${featured ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/11]"}`}>
          <Cover p={p} big={featured} />
          <div className="absolute right-4 top-4 grid size-11 translate-y-2 place-items-center rounded-full bg-bg text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Arrow />
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-3 font-mono text-xs text-muted">
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span>{p.category}</span>
              <span>·</span>
              <span>{p.year}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">{p.title}</h3>
            <p className="mt-1 text-muted">{p.summary}</p>
          </div>
          <div className="hidden shrink-0 gap-1.5 pt-6 sm:flex">
            {p.stack.slice(0, 4).map((s) => (
              <span key={s} title={s} className="grid size-8 place-items-center rounded-full border border-line text-muted">
                <TechIcon name={s} className="size-3.5" />
              </span>
            ))}
          </div>
        </div>
      </button>
    </motion.article>
  )
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm md:items-center md:p-6" onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-bg md:rounded-3xl"
      >
        <div className="group relative aspect-[16/8] overflow-hidden">
          <Cover p={p} big />
          <button onClick={onClose} aria-label="Tutup" className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full bg-bg/90 text-ink backdrop-blur">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span className="rounded-full bg-accent px-2.5 py-1 text-accent-ink">{p.category}</span>
            <span>{p.year}</span>
            <span>·</span>
            <span>{p.role}</span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">{p.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{p.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm">
                <TechIcon name={s} className="size-4" colored />
                {s}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-medium text-bg transition hover:bg-accent hover:text-accent-ink">
                Lihat live <Arrow />
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-medium transition hover:border-ink">
                <TechIcon name="github" className="size-4" /> Source code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const categories = useMemo(() => ["Semua", ...Array.from(new Set(projects.map((p) => p.category)))], [])
  const [filter, setFilter] = useState("Semua")
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])
  const list = filter === "Semua" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading index="04" label="Karya Pilihan" title={<>Proyek yang saya <span className="text-muted">banggakan.</span></>}>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`relative cursor-pointer rounded-full border px-4 py-2 text-sm transition ${filter === c ? "border-ink text-bg" : "border-line text-muted hover:text-ink"}`}>
                {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </SectionHeading>

        <motion.div layout className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <Card key={p.title} p={p} i={i} featured={filter === "Semua" && (i === 0 ? !!p.featured : i === list.length - 1 && list[0].featured && (list.length - 1) % 2 === 1)} onOpen={() => setSelected(p)} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-16 text-center">
          <a href={socials[0].href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-ink pb-1 font-medium transition hover:border-accent hover:text-accent">
            Lihat semua di GitHub <Arrow />
          </a>
        </Reveal>
      </div>

      <AnimatePresence>{selected && <Modal p={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
