import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Static export: hasil build ada di folder `out/` dan bisa di-host di mana saja
  // (Vercel, Netlify, GitHub Pages, cPanel, dll).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
}

export default nextConfig
