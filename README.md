# Portofolio — Revano Maliq

Website portofolio personal dibangun dengan **Next.js 16 (App Router)**, **Tailwind CSS v4**, dan **Motion**.
Diekspor sebagai situs statis, jadi bisa di-host gratis di Vercel, Netlify, GitHub Pages, atau cPanel.

## Fitur
- Mode terang/gelap tanpa kedipan (mengikuti sistem, tersimpan di browser), transisi halus via View Transitions
- Hero dengan peran yang berganti, kartu profil 3D tilt, counter statistik animasi
- Navbar mengambang dengan jam lokal (WIB), indikator section aktif, progress bar scroll
- Command palette **⌘K / Ctrl+K** untuk navigasi cepat, ganti tema, salin email
- Bento "Tentang", accordion "Pengalaman", stack per kategori dengan ikon asli
- Proyek dengan filter kategori, layout animasi, dan modal detail berisi slide halaman pelanggan dan dashboard admin (cover otomatis bila belum ada gambar)
- Form kontak (langsung terkirim ke email lewat Web3Forms)
- SEO: metadata, Open Graph, sitemap.xml, robots.txt · Aksesibel & menghormati `prefers-reduced-motion`

## Mulai
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Mengganti isi
**Semua konten ada di `src/data/portfolio.ts`** — nama, bio, sosial media, pengalaman, stack, dan proyek.
- Foto: taruh di `public/images/profile.jpg` lalu isi `profile.photo = "/images/profile.jpg"`
- CV: taruh PDF di `public/` lalu isi `profile.cv`
- Gambar proyek: taruh screenshot polos di `public/image/` lalu isi `image` pada proyek. Bingkai macOS digambar otomatis
- Slide dashboard admin: isi `dashboard` dengan screenshot kedua. Kosongkan bila proyek tidak punya dashboard terpisah
- Warna aksen: ubah `--accent` di `src/app/globals.css`

## Form kontak
Isi `formAccessKey` di `src/data/form.ts` dengan access key dari https://web3forms.com, lalu build ulang.
Pesan akan langsung masuk ke email yang didaftarkan. Tanpa key, tombol kirim membuka aplikasi email pengunjung.

## Deploy
- **Vercel**: import repo, klik Deploy (tanpa konfigurasi).
- **Netlify / cPanel / GitHub Pages**: jalankan `npm run build`, upload isi folder `out/`.
