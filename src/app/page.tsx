"use client"

import { useState } from "react"
import CommandPalette from "@/components/CommandPalette"
import { Contact, Footer } from "@/components/Contact"
import Hero from "@/components/Hero"
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"
import { About, Experience, Marquee, Stack } from "@/components/Sections"

export default function Home() {
  const [palette, setPalette] = useState(false)
  return (
    <>
      <Navbar onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} setOpen={setPalette} />
    </>
  )
}
