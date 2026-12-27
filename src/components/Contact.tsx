"use client"

import { useState } from "react"
import { formAccessKey, whatsappNumber } from "@/data/form"
import { profile, socials } from "@/data/portfolio"
import { TechIcon } from "./Icon"
import { Arrow, Magnetic, Reveal } from "./ui"

/**
 * Form kontak. Pesan dikirim lewat Web3Forms ke email pemilik access key di src/data/form.ts.
 * Selama key masih kosong, form membuka aplikasi email pengunjung (mailto).
 */
const ENDPOINT = "https://api.web3forms.com/submit"
const TIMEOUT_MS = 20_000

const WHATSAPP_URL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo ${profile.shortName}, saya lihat portofoliomu dan ingin diskusi soal proyek.`)}`

const topics = ["Website", "Aplikasi Web", "UI/UX", "Konsultasi", "Lainnya"]

export function Contact() {
  const [topic, setTopic] = useState(topics[0])
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [mailto, setMailto] = useState(`mailto:${profile.email}`)
  const [copied, setCopied] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const subject = `[${topic}] Pesan dari ${data.name}`
    const body = `Halo ${profile.shortName},\n\n${data.message}\n\n— ${data.name} (${data.email})`
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    if (!formAccessKey) {
      window.location.href = mailtoUrl
      return
    }

    setMailto(mailtoUrl)
    setStatus("sending")
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, topic, subject, from_name: data.name, replyto: data.email, access_key: formAccessKey }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      const result = await res.json()
      if (!res.ok || !result.success) throw new Error(result.message)
      setStatus("sent")
      form.reset()
    } catch {
      // Isi form sengaja tidak dihapus supaya pengunjung bisa mencoba lagi.
      setStatus("error")
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const input = "w-full border-b border-line bg-transparent py-4 text-lg outline-none transition placeholder:text-muted/70 focus:border-accent"

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -bottom-60 -left-40 size-[600px] rounded-full bg-accent/15 blur-[160px]" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-2">
        <div className="min-w-0">
          <Reveal>
            <div className="eyebrow mb-5 flex items-center gap-3">
              <span className="text-accent">05</span>
              <span className="h-px w-8 bg-line" />
              <span>Kontak</span>
            </div>
            <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl">
              Punya ide?
              <br />
              <span className="text-accent">Ayo wujudkan.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">Ceritakan proyekmu, saya biasanya membalas dalam 1×24 jam.</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <button onClick={copy} className="group flex max-w-full cursor-pointer flex-wrap items-center gap-4 text-left">
              <span className="min-w-0 break-words font-display text-xl font-medium underline decoration-line decoration-2 underline-offset-8 transition group-hover:decoration-accent md:text-3xl">{profile.email}</span>
              <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition group-hover:border-ink group-hover:text-ink">{copied ? "Tersalin ✓" : "Salin"}</span>
            </button>
          </Reveal>

          {(whatsappNumber || profile.cv) && (
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              {whatsappNumber && (
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-line bg-surface px-6 py-3.5 font-medium transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0b0b0a]">
                  <TechIcon name="whatsapp" className="size-5" />
                  Chat via WhatsApp
                </a>
              )}
              {profile.cv && (
                <a href={profile.cv} download className="inline-flex items-center gap-3 rounded-full border border-line bg-surface px-6 py-3.5 font-medium transition hover:border-ink hover:bg-ink hover:text-bg">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                  </svg>
                  Unduh CV
                </a>
              )}
            </Reveal>
          )}

          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-bg">
                <TechIcon name={s.icon} className="size-4" />
                {s.label}
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0">
          <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6 md:p-10">
            <p className="eyebrow mb-4">Saya tertarik dengan</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {topics.map((t) => (
                <button type="button" key={t} onClick={() => setTopic(t)} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${topic === t ? "border-accent bg-accent text-accent-ink" : "border-line text-muted hover:border-ink hover:text-ink"}`}>
                  {t}
                </button>
              ))}
            </div>
            {/* Jebakan bot: tidak terlihat oleh pengunjung, pesan yang mencentangnya ditolak Web3Forms */}
            <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
            <label className="sr-only" htmlFor="name">Nama</label>
            <input id="name" name="name" autoComplete="name" required placeholder="Nama kamu" className={input} />
            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required placeholder="Email" className={input} />
            <label className="sr-only" htmlFor="message">Pesan</label>
            <textarea id="message" name="message" required rows={4} placeholder="Ceritakan proyekmu…" className={`${input} resize-none`} />

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted" aria-live="polite">
                {status === "sent" && "Terkirim! Terima kasih 🙌"}
                {status === "error" && (
                  <>
                    Gagal mengirim. Coba lagi atau{" "}
                    <a href={mailto} className="text-ink underline underline-offset-4 hover:text-accent">kirim lewat email</a>.
                  </>
                )}
              </p>
              <Magnetic>
                <button disabled={status === "sending"} className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-3.5 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink disabled:opacity-60">
                  {status === "sending" ? "Mengirim…" : "Kirim pesan"}
                  <span className="grid size-7 place-items-center rounded-full bg-bg text-ink transition-transform group-hover:rotate-45">
                    <Arrow className="size-3.5" />
                  </span>
                </button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 pt-16 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 text-sm text-muted">
          <p>
            © {year} {profile.name}. Dibuat dengan Next.js & secangkir kopi.
          </p>
          <a href="#top" className="inline-flex items-center gap-2 transition hover:text-ink">
            Kembali ke atas
            <span className="grid size-8 place-items-center rounded-full border border-line">↑</span>
          </a>
        </div>
        <p aria-hidden className="mt-10 select-none overflow-hidden whitespace-nowrap text-center font-display text-[17vw] font-bold leading-[0.8] tracking-[-0.06em] text-ink/[0.06] md:text-[14vw]">
          {profile.shortName.toUpperCase()}
        </p>
      </div>
    </footer>
  )
}
