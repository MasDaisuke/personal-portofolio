# Rasendriyo Reswara Iriawanto — Futuristic Personal Portfolio

Personal portfolio website untuk **Rasendriyo Reswara Iriawanto (Riyo)** — Photographer, Videographer, Video Editor, Graphic Designer, & Producer — dibangun dengan desain futuristik bertema **deep obsidian black ke electric blue**.

## Fitur Utama

- **Futuristic Blue-to-Obsidian Design System**: Optical viewfinder HUD, pointer-reactive blue volumetric spotlight, frosted dark-blue glassmorphism, dan tipografi geometris (`Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`).
- **Spektrum Gaya Desain, Profesi & Output**: Menampilkan 6 disiplin utama (Corporate Editorial Photography, Concert & Live Stage, Street & Railway Documentary, Poster & Graphic Design, Video & Podcast Production, Automotive & Graduation Photography) dengan navigasi filter langsung ke arsip karya.
- **Arsip Karya Terintegrasi (4 Sumber Referensi)**:
  - **Figma (`Punya-Riyo`)**: Portfolio Book 2026, PT. MRT Jakarta Output, Poster Design Suite, IF-CAST Podcast, Indo Railway Media & Diagram Struktur KAI Daop 8.
  - **Adobe Behance (`rasendriyoi`)**: Live Concert by Geisha, Capturing Light & Stories Guide, Internship Documentation.
  - **Google Drive (`File Foto`)**: IMX 2026 Automotive Spotting & Surabaya Gubeng (SGU) Railway Documentary.
  - **Instagram (`@rasendriyori`)**: Urban street, commuter rail, concert & car spotting highlights.
- **Cinema Lightbox & Case Study Drawer**: Pratinjau galeri penuh dengan filmstrip, navigasi keyboard (`← / → / Esc`), color grading palette inspector, daftar deliverables, dan tombol apresiasi.
- **Case Study Khusus PT. MRT Jakarta (Perseroda)**: 5 topik dokumentasi Corporate Communication Internship (Agu–Okt 2026) lengkap dengan color swatches resmi.
- **Integrasi Supabase Postgres**:
  - Live view & appreciation (like) counter atomik per proyek.
  - Formulir kolaborasi / booking (`contact_inquiries`) dengan Row-Level Security (RLS).
  - Guestbook / apresiasi pengunjung (`guestbook_notes`).

## Stack Teknologi

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components) + React 19 + TypeScript
- **Styling & Animasi**: Tailwind CSS v4 + Framer Motion + Lucide Icons
- **Database**: Supabase Postgres (RLS + atomic RPC counters)
- **Hosting & Telemetry**: Vercel + `@vercel/functions` Custom Metrics

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
# Isi NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

Migrasi database tersedia di [`supabase/migrations/001_initial_portfolio_schema.sql`](supabase/migrations/001_initial_portfolio_schema.sql).
