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

### Prasyarat

- Node.js 22 atau lebih baru
- pnpm 9

### Install dari root monorepo

```bash
pnpm install
```

Perintah ini menginstall dependency untuk `apps/web`, `apps/api`, dan
`packages/shared` sekaligus. Jangan dijalankan di dalam folder aplikasi
sendiri.

### Jalankan web dan API

```bash
pnpm dev
```

Perintah ini menjalankan `apps/web` dan `apps/api` bersamaan di terminal yang
sama.

### Pemeriksaan

```bash
pnpm lint        # lint semua workspace
pnpm typecheck   # typecheck semua workspace
pnpm test        # test semua workspace
pnpm build       # build semua workspace
```

Perintah `dev`, `lint`, `typecheck`, `test`, dan `build` tersedia di root
repository dan menjalankan tiap workspace.

### Database lokal

1. Salin `.env.example` menjadi `.env` dan isi nilai lokal.
2. Jalankan PostgreSQL dengan Docker Compose.
3. Jalankan migration Prisma (langkah pertama aplikasi API tersedia setelah
   Milestone 1).

Jangan commit `.env` atau secret apa pun.

### Dokumentasi

- `docs/prd.md` — kebutuhan produk dan roadmap MVP
- `docs/team-workflow.md` — workflow tim dan template prompt AI
- `docs/adr/` — catatan keputusan teknis
- `AGENTS.md` — instruksi bersama untuk AI agent
