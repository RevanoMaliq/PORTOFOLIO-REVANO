"use client"

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { useEffect, useState } from "react"
import { profile, socials, stats } from "@/data/portfolio"
import { TechIcon } from "./Icon"
import { Arrow, Counter, Magnetic } from "./ui"

const ease = [0.22, 1, 0.36, 1] as const

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="whitespace-nowrap text-accent"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Kartu profil dengan efek tilt 3D mengikuti kursor */
function ProfileCard() {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 20 })
  const glareX = useTransform(mx, [0, 1], ["0%", "100%"])
  const glareY = useTransform(my, [0, 1], ["0%", "100%"])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, ease, delay: 0.5 }}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-full max-w-sm"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width)
          my.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => {
          mx.set(0.5)
          my.set(0.5)
        }}
        className="group relative overflow-hidden rounded-[28px] border border-line bg-surface p-3 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.35)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-surface-2">
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt={profile.name} className="size-full object-cover grayscale transition duration-700 group-hover:grayscale-0" />
          ) : (
            <div className="bg-grid relative grid size-full place-items-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--accent),transparent_55%)] opacity-25" />
              <span className="relative font-display text-[9rem] font-bold leading-none tracking-tighter text-ink/90">{profile.initials}</span>
            </div>
          )}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.55), transparent 45%)`) }}
          />
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-bg/80 px-3 py-1.5 text-xs font-medium backdrop-blur">
            <span className={`size-2 rounded-full ${profile.available ? "pulse-dot bg-green-500" : "bg-muted"}`} />
            {profile.available ? "Available" : "Busy"}
          </div>
        </div>
        <div className="flex items-center justify-between px-2 pb-1 pt-4">
          <div>
            <p className="font-display text-lg font-semibold leading-tight">{profile.name}</p>
            <p className="text-sm text-muted">{profile.location}</p>
          </div>
          <div className="flex gap-1.5">
            {socials.slice(0, 3).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-9 place-items-center rounded-full border border-line text-muted transition hover:border-ink hover:bg-ink hover:text-bg">
                <TechIcon name={s.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Chip mengambang */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease }}
        className="absolute -left-10 top-[64%] hidden rotate-[-6deg] rounded-xl border border-line bg-surface px-3 py-2 font-mono text-xs shadow-lg md:block"
      >
        <span className="text-accent">const</span> passion = <span className="text-green-600 dark:text-green-400">&quot;build&quot;</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.25, duration: 0.7, ease }}
        className="absolute -right-5 bottom-24 hidden rotate-[5deg] items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-medium shadow-lg md:flex"
      >
        <TechIcon name="Figma" className="size-4" colored /> + <TechIcon name="Next.js" className="size-4" />
        <span className="text-muted">= ❤</span>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const words = profile.headline.split(" ")
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-accent/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 py-1.5 pl-2 pr-4 text-xs text-muted backdrop-blur"
          >
            <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] text-bg">2026</span>
            {profile.availabilityText}
          </motion.div>

          <h1 className="font-display text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            <motion.span className="block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 }}>
              Halo, saya
            </motion.span>
            <motion.span className="block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.2 }}>
              {profile.shortName}
              <span className="text-accent">.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-6 font-display text-xl font-medium tracking-tight md:text-3xl"
          >
            <RotatingRole />
          </motion.p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {words.map((w, i) => (
              <motion.span key={i} className="inline-block" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.55 + i * 0.03, duration: 0.5 }}>
                {w}&nbsp;
              </motion.span>
            ))}
          </p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7, ease }} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-3.5 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink">
                Lihat karya
                <span className="grid size-7 place-items-center rounded-full bg-bg text-ink transition-transform group-hover:rotate-45">
                  <Arrow className="size-3.5" />
                </span>
              </a>
            </Magnetic>
            {profile.cv ? (
              <a href={profile.cv} download className="rounded-full border border-line px-6 py-3.5 font-medium transition hover:border-ink">
                Unduh CV
              </a>
            ) : (
              <a href="#contact" className="rounded-full border border-line px-6 py-3.5 font-medium transition hover:border-ink">
                Ajak ngobrol
              </a>
            )}
          </motion.div>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label} className="px-4 first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
                <p className="mt-1 text-xs text-muted md:text-sm">{s.label}</p>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="lg:col-span-5">
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}
