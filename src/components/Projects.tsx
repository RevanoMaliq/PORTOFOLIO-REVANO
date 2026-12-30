"use client"

import { AnimatePresence, motion } from "motion/react"
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react"
import { projects, socials, type Project } from "@/data/portfolio"
import { TechIcon } from "./Icon"
import { Arrow, Reveal, SectionHeading } from "./ui"

function MacIcon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg className={`size-[1.25em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

// Screenshot di dalam jendela macOS. Toolbar memakai satuan em supaya ikut mengecil di kartu kecil dan HP.
function MacWindow({ p }: { p: Project }) {
  const host = p.address ?? p.live?.match(/^https?:\/\/([^/]+)/)?.[1]
  return (
    <div className="absolute inset-0 bg-cover bg-center transition duration-700 [container-type:size] group-hover:scale-[1.04]" style={{ backgroundImage: "url(/image/wallpaper-mac.svg)" }}>
      <div className="absolute inset-0 m-auto flex h-[90cqh] w-[min(100cqw-10cqh,155cqh)] flex-col overflow-hidden rounded-[1em] text-[length:clamp(7px,5px+0.7cqw,12.5px)] shadow-[0_0_0_1px_rgb(20_24_60/0.14),0_0.3em_0.8em_rgb(24_28_84/0.18),0_1.2em_2.6em_-0.6em_rgb(24_28_84/0.45)]">
        <div aria-hidden className="grid h-[2.75em] shrink-0 grid-cols-[1fr_41%_1fr] items-center border-b border-[#d2d4da] bg-[#ededf2] px-[1.07em] text-[#2b2b30]">
          <div className="flex items-center gap-[0.9em]">
            <div className="mr-[0.6em] flex gap-[0.44em]">
              <span className="size-[0.83em] rounded-full bg-[#ff5f57]" />
              <span className="size-[0.83em] rounded-full bg-[#febc2e]" />
              <span className="size-[0.83em] rounded-full bg-[#28c840]" />
            </div>
            <MacIcon d="M15 5l-7 7 7 7" />
            <MacIcon d="M9 5l7 7-7 7" className="opacity-45" />
            <MacIcon d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM9.5 5v14" />
          </div>
          <div className="flex h-[1.7em] items-center justify-center gap-[0.4em] rounded-[0.57em] bg-white leading-none whitespace-nowrap shadow-[0_0_0_1px_rgb(0_0_0/0.05)]">
            {host && (
              <svg className="size-[0.9em] shrink-0 text-[#6b6b70]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm2 0h6V7a3 3 0 0 0-6 0z" />
              </svg>
            )}
            {host ?? p.title}
          </div>
          <div className="flex items-center justify-end gap-[1.35em]">
            <MacIcon d="M12 15V3M8 6.5L12 3l4 3.5M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" />
            <MacIcon d="M12 4v16M4 12h16" />
            <MacIcon d="M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
          </div>
        </div>
        {/* will-change: supaya teks kecil di screenshot tidak bergerigi di Chrome. scale: supaya gambar menutup penuh sampai tepi jendela. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.title} className="min-h-0 w-full flex-1 origin-top scale-[1.005] object-cover object-top will-change-transform" />
      </div>
    </div>
  )
}

function Cover({ p, big = false }: { p: Project; big?: boolean }) {
  if (p.image) return <MacWindow p={p} />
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
        <div className={`relative overflow-hidden rounded-3xl border border-line bg-surface-2 ${featured ? "aspect-[16/10] md:aspect-[16/9]" : "aspect-[16/11]"}`}>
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
  const track = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)
  const slides: Project[] = p.dashboard ? [p, { ...p, image: p.dashboard, title: "Dashboard admin" }] : [p]
  const [zoom, setZoom] = useState(false)
  const go = useCallback((i: number) => {
    setZoom(false)
    track.current?.scrollTo({ left: i * track.current.clientWidth })
  }, [])

  // Titik zoom dalam persen, dan posisi jari terakhir
  const at = useRef({ x: 50, y: 50, px: 0, py: 0 })
  const aim = (el: HTMLElement, x: number, y: number) => {
    at.current.x = Math.min(100, Math.max(0, x))
    at.current.y = Math.min(100, Math.max(0, y))
    el.style.setProperty("--zoom-at", `${at.current.x}% ${at.current.y}%`)
  }
  const pan = (e: PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const { x, y, px, py } = at.current
    at.current.px = e.clientX
    at.current.py = e.clientY
    if (!zoom || e.type === "pointerdown") return
    // Mouse: gambar mengikuti kursor. Jari: gambar ikut terseret (skala 2, jadi 1:1 dengan gerakan jari).
    if (e.pointerType === "mouse") aim(el, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100)
    else aim(el, x - ((e.clientX - px) / r.width) * 100, y - ((e.clientY - py) / r.height) * 100)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") go(0)
      if (e.key === "ArrowRight") go(1)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose, go])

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
        {/* sticky: tombol tutup tetap terlihat saat penjelasan digulir. */}
        <div className="sticky top-0 z-10 flex h-0 justify-end">
          <button onClick={onClose} aria-label="Tutup" className="m-0.5 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-bg/90 text-ink backdrop-blur md:m-4 md:size-10">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="group relative aspect-[16/8] overflow-hidden">
          <div ref={track} onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className={`flex h-full snap-x snap-mandatory overflow-y-hidden overscroll-x-contain scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden ${zoom ? "overflow-x-hidden" : "overflow-x-auto"}`}>
            {slides.map((s) => (
              <button
                key={s.title}
                aria-label={`${zoom ? "Perkecil" : "Perbesar"} gambar: ${s.title}`}
                onPointerDown={pan}
                onPointerMove={pan}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  // detail 0: ditekan lewat keyboard, jadi zoom ke tengah
                  if (!zoom) aim(e.currentTarget, e.detail ? ((e.clientX - r.left) / r.width) * 100 : 50, e.detail ? ((e.clientY - r.top) / r.height) * 100 : 50)
                  setZoom(!zoom)
                }}
                className={`relative w-full shrink-0 snap-center overflow-hidden ${zoom ? "cursor-zoom-out touch-none" : "cursor-zoom-in"}`}
              >
                <div className={`absolute inset-0 origin-(--zoom-at) transition-transform duration-300 motion-reduce:transition-none ${zoom ? "scale-200" : ""}`}>
                  <Cover p={s} big />
                </div>
              </button>
            ))}
          </div>
          {p.dashboard && !zoom && (
            <button onClick={() => go(1 - slide)} aria-label={slide ? "Slide sebelumnya" : "Slide berikutnya"} className={`absolute top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-bg/90 text-ink backdrop-blur md:size-10 ${slide ? "left-0.5 md:left-4" : "right-0.5 md:right-4"}`}>
              <MacIcon d={slide ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
            </button>
          )}
        </div>
        {p.dashboard && (
          <div className="flex flex-wrap gap-2 px-6 pt-5 md:px-10">
            {["Halaman pelanggan", "Dashboard admin"].map((label, i) => (
              <button key={label} onClick={() => go(i)} aria-pressed={slide === i} className={`cursor-pointer rounded-full border px-3 py-2 text-sm whitespace-nowrap transition md:px-4 ${slide === i ? "border-ink bg-ink text-bg" : "border-line text-muted hover:text-ink"}`}>
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span className="rounded-full bg-accent px-2.5 py-1 text-accent-ink">{p.category}</span>
            <span>{p.year}</span>
            <span>·</span>
            <span>{p.role}</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{p.title}</h3>
            {(p.live || p.repo) && (
              <div className="flex flex-wrap gap-3">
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
            )}
          </div>
          <p className="mt-4 text-lg leading-relaxed text-muted">{p.description}</p>
          {p.details && (
            <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
              {p.details.map((d) => (
                <div key={d.title}>
                  <h4 className="font-display text-xl font-semibold tracking-tight">{d.title}</h4>
                  <ul className="mt-4 space-y-2 text-muted">
                    {d.items.map((x) => (
                      <li key={x} className="flex gap-3">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm">
                <TechIcon name={s} className="size-4" colored />
                {s}
              </span>
            ))}
          </div>
          {p.credit && (
            <a href={p.credit.href} target="_blank" rel="noreferrer" className="mt-6 block text-xs text-muted underline underline-offset-4 hover:text-ink">
              {p.credit.text}
            </a>
          )}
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
