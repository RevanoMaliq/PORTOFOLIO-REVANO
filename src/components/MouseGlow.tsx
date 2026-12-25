"use client"

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react"
import { useEffect, useState } from "react"

/** Cahaya di background yang mengikuti mouse */
export default function MouseGlow() {
  const [show, setShow] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 150, damping: 25 })
  const y = useSpring(my, { stiffness: 150, damping: 25 })
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, color-mix(in srgb, var(--accent) 22%, transparent), transparent 75%)`

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      mx.set(e.clientX)
      my.set(e.clientY)
      setShow(true)
    }
    const leave = () => setShow(false)
    window.addEventListener("pointermove", move)
    document.documentElement.addEventListener("mouseleave", leave)
    return () => {
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("mouseleave", leave)
    }
  }, [mx, my])

  return (
    <motion.div
      aria-hidden
      style={{ background }}
      className={`pointer-events-none fixed inset-0 -z-10 transition-opacity duration-500 ${show ? "opacity-100" : "opacity-0"}`}
    />
  )
}