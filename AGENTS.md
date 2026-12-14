# Temuara — Instruksi untuk AI Agent

## Produk
Temuara adalah platform booking dan manajemen event untuk portfolio.
Tagline: *Temukan event, amankan tempatmu.*
Alur inti: organizer membuat event, participant booking, pembayaran
sandbox Midtrans terkonfirmasi lewat webhook, participant menerima
e-ticket QR, organizer melakukan check-in.

## Stack
- Frontend: Next.js + TypeScript di `apps/web`
- Backend: NestJS + TypeScript di `apps/api`
- Shared types/enum/validasi: `packages/shared`
- Database: PostgreSQL dengan Prisma
- Auth: server-side session cookie `httpOnly`
- Pembayaran sandbox: Midtrans
- CI/CD: GitHub Actions

## Pembagian kerja
- Ghuru: backend, database, auth, booking/payment logic, keamanan, CI/CD.
- Teman frontend: Next.js, UI/UX, integrasi API, aksesibilitas.
- Bersama: scope MVP, kontrak API, shared types, code review, README.

## Aturan kerja
- Kerjakan hanya issue yang diminta. Jangan menambah fitur di luar scope.
- Jangan mengubah kontrak API atau `packages/shared` tanpa menyebutkannya
  secara eksplisit dalam ringkasan perubahan.
- Jangan commit secret, token, password, Midtrans Server Key, atau `.env` asli.
- Validasi input selalu dilakukan di backend.
- Operasi booking dan pembayaran harus transaksional; webhook Midtrans harus
  terverifikasi dan idempotent.
- Tambahkan atau perbarui test untuk kapasitas, transisi status,
  auth/otorisasi, dan webhook.
- UI wajib memiliki loading, empty, success, dan error state yang masuk akal.
- Setelah mengubah kode, jalankan lint, typecheck, test terkait, dan build.
- Ringkas perubahan, file yang disentuh, cara menguji, dan risiko tersisa.

## Definition of Done
Acceptance criteria issue terpenuhi, pemeriksaan lokal lulus, tidak ada
secret di repository, dokumentasi/kontrak yang terdampak diperbarui, dan
Pull Request siap direview manusia.
