"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState, type ReactNode } from "react"
import { experiences, now, profile, services, stack } from "@/data/portfolio"
import { TechIcon } from "./Icon"
import { Reveal, SectionHeading } from "./ui"

/* ---------------- Marquee ---------------- */
/**
 * Baris berjalan tanpa sambungan: isi disalin 4x lalu digeser tepat satu salinan.
 * Jarak antar item harus berupa padding di tiap item (bukan gap), supaya semua salinan sama lebar.
 */
function MarqueeTrack({ children, reverse = false }: { children: ReactNode; reverse?: boolean }) {
  return (
    <div className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
      {[0, 1, 2, 3].map((n) => (
        <div key={n} className="flex shrink-0 items-center">
          {children}
        </div>
      ))}
    </div>
  )
}

/**
 * Pita miring untuk running teks dan running logo. Kemiringannya diatur di satu tempat ini (-rotate-2),
 * jadi keduanya selalu sama. Padding 2vw memberi ruang supaya ujung pita tidak terpotong di layar lebar.
 */
function MarqueeBand({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="overflow-hidden py-[calc(2vw+0.5rem)]" aria-hidden>
      <div className={`-mx-6 -rotate-2 border-y border-line ${className}`}>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent_1rem,black_10%,black_90%,transparent_calc(100%-1rem))]">{children}</div>
      </div>
    </div>
  )
}

export function Marquee() {
  const items = profile.roles.concat(["Clean Code", "Pixel Perfect", "Scalable Systems"])
  return (
    <MarqueeBand className="whitespace-nowrap bg-ink py-5 font-display text-2xl font-medium tracking-tight text-bg md:text-4xl">
      <MarqueeTrack>
        {items.map((t) => (
          <span key={t} className="flex shrink-0 items-center gap-10 pr-10">
            {t}
            <svg className="size-5 shrink-0 text-accent" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
          </span>
        ))}
      </MarqueeTrack>
    </MarqueeBand>
  )
}

/* ---------------- About (bento) ---------------- */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeading index="01" label="Tentang" title={<>Building digital solutions, <span className="text-muted">that make a difference.</span></>} />

      <div className="grid auto-rows-[minmax(180px,auto)] gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4 md:row-span-2">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-7 md:p-10">
            <div className="space-y-5 text-lg leading-relaxed md:text-xl">
              {profile.bio.map((p, i) => (
                <p key={i} className={i === 0 ? "text-ink" : "text-muted"}>
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {services.map((s, i) => (
                <div key={s.title} className="rounded-2xl bg-surface-2 p-4">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <p className="mt-2 font-display font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm text-muted">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-accent p-7 text-accent-ink">
            <p className="eyebrow !text-current opacity-70">Lokasi</p>
            <p className="mt-3 font-display text-3xl font-semibold">{profile.location}</p>
            <p className="mt-1 opacity-80">Terbuka untuk peluang karier, proyek freelance, dan kolaborasi profesional, baik secara remote maupun on-site.</p>
            <svg className="absolute -bottom-10 -right-10 size-44 opacity-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
            </svg>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <div className="h-full rounded-3xl border border-line bg-surface p-7">
            <p className="eyebrow">Sekarang</p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Membangun", now.building],
                ["Belajar", now.learning],
                ["Mendengar", now.listening],
              ].map(([k, v]) => (
                <li key={k} className="flex flex-col">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</span>
                  <span className="font-medium">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Experience (accordion) ---------------- */
export function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading index="02" label="Pengalaman" title="My journey so far.">
          Perjalanan membangun kompetensi, menghadapi tantangan nyata, dan menciptakan solusi melalui teknologi, inovasi, serta kolaborasi.
        </SectionHeading>

        <ul className="border-t border-line">
          {experiences.map((x, i) => {
            const isOpen = open === i
            return (
              <Reveal key={x.company + x.role} delay={i * 0.05}>
                <li className="border-b border-line">
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="group grid w-full cursor-pointer grid-cols-12 items-center gap-4 py-7 text-left md:py-9">
                    <span className="col-span-12 font-mono text-xs text-muted md:col-span-2">{x.period}</span>
                    <span className="col-span-10 md:col-span-6">
                      <span className="block font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">{x.role}</span>
                      <span className="text-muted">{x.company}</span>
                    </span>
                    <span className="hidden text-sm text-muted md:col-span-3 md:block">{x.type}</span>
                    <span className={`col-span-2 ml-auto grid size-10 place-items-center rounded-full border border-line transition-all md:col-span-1 ${isOpen ? "rotate-45 border-accent bg-accent text-accent-ink" : "group-hover:border-ink"}`}>
                      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <div className="grid grid-cols-12 gap-4 pb-9">
                          <div className="col-span-12 md:col-span-6 md:col-start-3">
                            <p className="text-lg">{x.summary}</p>
                            <ul className="mt-4 space-y-2 text-muted">
                              {x.points.map((p) => (
                                <li key={p} className="flex gap-3">
                                  <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                                  {p}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="col-span-12 flex flex-wrap content-start gap-2 md:col-span-4">
                            {x.stack.map((s) => (
                              <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs">
                                <TechIcon name={s} className="size-3.5" />
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Stack ---------------- */
export function Stack() {
  const all = stack.flatMap((g) => g.items)
  return (
    <section id="stack" className="border-t border-line bg-surface pb-10 md:pb-14">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading index="03" label="Stack" title={<>Teknologi di balik<span className="text-accent"> solusi saya.</span></>}>
          Kombinasi teknologi, framework, dan infrastruktur yang saya gunakan untuk membangun solusi digital yang efisien, andal, dan berkelanjutan.
        </SectionHeading>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {stack.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.08} className="bg-surface">
              <div className="h-full p-7 md:p-9">
                <div className="mb-6 flex items-baseline justify-between">
                  <h3 className="font-display text-xl font-semibold">{g.group}</h3>
                  <span className="font-mono text-xs text-muted">{String(g.items.length).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="group inline-flex cursor-default items-center gap-2 rounded-xl border border-line bg-bg px-3 py-2 text-sm transition hover:-translate-y-0.5 hover:border-ink">
                      <span className="grayscale transition group-hover:grayscale-0">
                        <TechIcon name={it} className="size-4" colored />
                      </span>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Baris ikon berjalan */}
      <MarqueeBand className="bg-bg py-8">
        <MarqueeTrack reverse>
          {all.map((t) => (
            <span key={t} className="shrink-0 pr-12 text-muted">
              <TechIcon name={t} className="size-8 opacity-60" />
            </span>
          ))}
        </MarqueeTrack>
      </MarqueeBand>
    </section>
  )
}
