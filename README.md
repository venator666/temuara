# Temuara

> *Temukan event, amankan tempatmu.*

Temuara adalah platform booking dan manajemen event yang dibangun sebagai
proyek portfolio fullstack untuk personal branding dan belajar teamwork.

## Alur inti

Organizer membuat event → participant booking → pembayaran sandbox Midtrans
terkonfirmasi melalui webhook → participant menerima e-ticket QR →
organizer melakukan check-in.

## Stack

- **Frontend:** Next.js + TypeScript (`apps/web`)
- **Backend:** NestJS + TypeScript (`apps/api`)
- **Shared:** types, enum, dan skema validasi (`packages/shared`)
- **Database:** PostgreSQL + Prisma
- **Auth:** server-side session cookie `httpOnly`
- **Pembayaran sandbox:** Midtrans
- **CI/CD:** GitHub Actions

## Status

Tahap perencanaan dan Milestone 0. Struktur aplikasi akan dibuat melalui
issue Milestone 0; lihat `docs/prd.md` dan `docs/team-workflow.md`.

## Menjalankan proyek

Instruksi final dilengkapi setelah scaffold Milestone 0 selesai. Garis besarnya:

1. Salin `.env.example` menjadi `.env` dan isi nilai lokal.
2. Jalankan PostgreSQL lokal dengan Docker Compose.
3. Install dependency dari root monorepo.
4. Jalankan migration Prisma.
5. Jalankan `apps/web` dan `apps/api`.

Jangan commit `.env` atau secret apa pun.

## Dokumentasi

- `docs/prd.md` — kebutuhan produk dan roadmap MVP
- `docs/team-workflow.md` — workflow tim dan template prompt AI
- `docs/adr/` — catatan keputusan teknis
- `AGENTS.md` — instruksi bersama untuk AI agent
