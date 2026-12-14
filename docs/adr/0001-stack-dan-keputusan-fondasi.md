# ADR 0001: Stack dan Keputusan Fondasi

Tanggal: 14 Desember 2026
Status: diterima

## Konteks

Temuara dibangun oleh dua orang sebagai proyek portfolio dan sarana belajar
teamwork. Ghuru mengerjakan backend, temannya mengerjakan frontend. Keduanya
memakai VS Code dengan AI agent seperti Cline atau Muse.

## Keputusan

- Monorepo GitHub dengan `apps/web`, `apps/api`, dan `packages/shared`.
- Frontend memakai Next.js + TypeScript.
- Backend memakai NestJS + TypeScript.
- Database memakai PostgreSQL dengan Prisma.
- Auth memakai server-side session cookie `httpOnly`.
- Pembayaran sandbox memakai Midtrans.
- CI/CD memakai GitHub Actions.

## Konsekuensi

- Batas frontend dan backend jelas, tetapi kontrak API harus disepakati
  sebelum fitur dikerjakan paralel.
- Session cookie membutuhkan konfigurasi CORS, CSRF, dan domain yang benar.
- Webhook Midtrans harus terverifikasi dan idempotent.
- Secret hanya disimpan di environment lokal dan GitHub Secrets.
