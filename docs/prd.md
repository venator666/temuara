# PRD dan Roadmap MVP: Temuara

**Temuara — Temukan event, amankan tempatmu.**

**Status:** Draf untuk disepakati Ghuru dan teman frontend  
**Tanggal:** 14 Desember 2026  
**Tujuan proyek:** Portfolio fullstack untuk personal branding dan belajar  
**Kapasitas Ghuru:** Sekitar 5–10 jam per minggu, tanpa deadline kaku  
**Arsitektur:** Next.js + TypeScript (`apps/web`), NestJS + TypeScript (`apps/api`), `packages/shared`, PostgreSQL, Prisma, GitHub Actions
**Autentikasi:** Server-side session dengan cookie `httpOnly`
**Pembayaran sandbox:** Midtrans

## 1. Ringkasan produk

Temuara memungkinkan organizer membuat dan mempublikasikan event, participant memesan tiket/slot, membayar melalui pembayaran sandbox, lalu menerima e-ticket QR. Organizer dapat memantau booking dan melakukan check-in sederhana.

Alur inti yang harus berhasil didemokan:

> Organizer membuat event → participant booking → pembayaran sandbox terkonfirmasi melalui webhook → participant menerima e-ticket QR → organizer memvalidasi check-in.

Fitur yang tidak diperlukan untuk alur tersebut ditunda setelah MVP.

## 2. Masalah dan peluang

Event kecil sering dikelola melalui formulir, spreadsheet, dan konfirmasi manual. Cara tersebut menyulitkan organizer memantau kapasitas, status pembayaran, dan daftar peserta. Participant juga tidak selalu menerima bukti booking yang jelas.

Proyek ini menyelesaikan versi sederhana masalah tersebut sekaligus menjadi portfolio yang menunjukkan:

- pengembangan frontend dan backend terpisah;
- pemodelan data dan transaksi database;
- autentikasi, otorisasi, dan keamanan aplikasi web;
- integrasi pembayaran dan webhook;
- pencegahan overbooking saat request bersamaan;
- kolaborasi melalui GitHub Issues, Pull Request, code review, dan CI/CD.

## 3. Target pengguna

### Organizer

Individu atau komunitas kecil yang mengadakan workshop, seminar, kelas, atau meetup. Organizer membutuhkan cara cepat untuk membuat event, membatasi kapasitas, melihat peserta, dan memvalidasi tiket.

### Participant

Pengunjung yang ingin menemukan event, memesan tempat, membayar, dan menyimpan bukti booking/e-ticket.

### Pengunjung publik

Pengunjung yang belum login dan hanya ingin melihat daftar serta detail event yang sudah dipublikasikan.

## 4. Tujuan dan ukuran keberhasilan

### Tujuan MVP

1. Alur inti organizer dan participant dapat didemokan dari awal sampai akhir.
2. Sistem tidak mengizinkan total booking aktif melebihi kapasitas event.
3. Status pembayaran dan booking konsisten, termasuk ketika webhook diterima berulang.
4. Repository menunjukkan workflow kolaborasi profesional: issue, branch, Pull Request, review, dan CI yang hijau.
5. Proyek memiliki README, seed data, akun demo, dan dokumentasi keputusan teknis yang layak untuk portfolio.

### Ukuran keberhasilan

- Demo publik atau lokal dapat menyelesaikan alur inti tanpa manipulasi database manual.
- Uji booking bersamaan membuktikan tidak terjadi overbooking.
- Webhook pembayaran yang sama dapat diproses berulang tanpa membuat pembayaran atau tiket ganda.
- Setiap fitur utama masuk melalui Pull Request yang lulus lint, typecheck, test terkait, dan build.
- README menjelaskan masalah, arsitektur, cara menjalankan proyek, keputusan teknis, dan keterbatasan MVP.

Ukuran bisnis seperti jumlah pengguna atau pendapatan bukan target MVP ini.

## 5. Scope MVP

### Masuk MVP

1. Registrasi, login, logout, dan sesi pengguna.
2. Dua role: `organizer` dan `participant`.
3. Organizer membuat, mengubah, mempublikasikan, dan membatalkan event miliknya.
4. Pengunjung melihat daftar dan detail event berstatus `published`.
5. Participant membuat booking selama kapasitas tersedia.
6. Booking memiliki status `pending`, `confirmed`, `cancelled`, atau `expired`.
7. Booking `pending` memiliki batas waktu pembayaran dan melepaskan kapasitas setelah expired.
8. Pembayaran sandbox dan webhook untuk mengonfirmasi booking.
9. E-ticket dengan QR code setelah booking `confirmed`.
10. Dashboard organizer untuk melihat event, booking, peserta, dan ringkasan penjualan.
11. Check-in sederhana menggunakan `ticket_code` dari QR.
12. Email konfirmasi booking.
13. Seed data dan akun demo untuk kebutuhan portfolio.

### Di luar MVP

- Refund otomatis dan pembagian pendapatan.
- Multi-organizer dalam satu event.
- Promo/voucher kompleks.
- Pemilihan kursi seperti bioskop.
- Aplikasi mobile native.
- Rekomendasi event berbasis AI.
- Marketplace publik berskala besar.
- Fitur sosial seperti komentar, following, dan ulasan.

Aturan anti-scope-creep: fitur baru hanya masuk MVP jika alur inti tidak dapat didemokan tanpanya.

## 6. Kebutuhan fungsional

### 6.1 Autentikasi dan otorisasi

- Pengguna dapat register dengan nama, email, dan kata sandi.
- Email harus unik dan dinormalisasi sebelum disimpan/dicari.
- Kata sandi disimpan sebagai hash yang aman, bukan teks biasa.
- Pengguna dapat login, logout, dan mengambil profil sesi saat ini.
- Endpoint organizer hanya dapat diakses role `organizer`.
- Organizer hanya dapat mengubah event miliknya.
- Participant hanya dapat melihat dan membatalkan booking miliknya.
- Metode auth yang dipilih: server-side session dengan cookie `httpOnly`, `Secure` di production, dan `SameSite` yang sesuai.
- Session token acak disimpan sebagai hash di database dan dapat dicabut saat logout.
- Mutasi yang memakai cookie sesi dilindungi dari CSRF.
- Password hashing memakai Argon2id atau bcrypt.

**Acceptance criteria**

- Pengguna tanpa sesi menerima respons tidak terautentikasi pada endpoint privat.
- Participant tidak dapat mengakses endpoint organizer.
- Organizer tidak dapat mengubah event milik organizer lain.
- Logout membuat sesi tidak dapat digunakan lagi.

### 6.2 Manajemen event

Event memiliki minimal:

- judul dan slug unik;
- deskripsi;
- lokasi fisik atau tautan online;
- waktu mulai dan selesai;
- timezone event;
- kapasitas;
- harga tiket;
- status `draft`, `published`, atau `cancelled`;
- organizer pemilik event.

Aturan:

- Waktu selesai harus setelah waktu mulai.
- Kapasitas dan harga tidak boleh negatif.
- Event `draft` dan `cancelled` tidak tampil di daftar publik.
- Event yang sudah memiliki booking aktif tidak boleh diubah secara sembarangan pada kapasitas, waktu, atau harga; aturan perubahan final harus eksplisit di implementasi.
- Waktu disimpan dalam UTC di database dan timezone event disimpan untuk tampilan.

**Acceptance criteria**

- Organizer dapat membuat draft, mengubahnya, lalu mempublikasikannya.
- Event published tampil di daftar publik.
- Transisi status yang tidak valid ditolak dengan error yang jelas.
- Slug event unik dan stabil untuk URL publik.

### 6.3 Penemuan event

- Pengunjung dapat melihat daftar event published.
- Pengunjung dapat membuka detail event berdasarkan slug.
- Detail menampilkan waktu, timezone, lokasi, harga, kapasitas, dan sisa tempat.
- MVP dapat memakai pencarian/filter sederhana berdasarkan kata kunci atau tanggal jika tidak mengganggu alur inti.

**Acceptance criteria**

- Daftar publik tidak menampilkan draft/cancelled.
- Sisa tempat dihitung dari booking aktif, bukan hanya booking confirmed.
- Halaman memiliki loading, empty, dan error state.

### 6.4 Booking dan kapasitas

- Participant yang login dapat membuat booking untuk event published.
- Booking awal berstatus `pending` dan memiliki `expires_at`.
- Jumlah tiket per booking dibatasi secara wajar untuk mencegah penyalahgunaan.
- Kapasitas aktif dihitung dari booking `confirmed` dan booking `pending` yang belum expired.
- Pembuatan booking berjalan dalam satu database transaction dengan locking atau update atomik.
- Participant dapat melihat daftar/detail booking miliknya.
- Participant dapat membatalkan booking sesuai aturan status.
- Booking pending yang melewati batas waktu menjadi `expired` dan kapasitasnya dilepas.

**Acceptance criteria**

- Booking ditolak jika jumlah yang diminta melebihi sisa kapasitas.
- Beberapa request bersamaan tidak dapat membuat total booking aktif melewati kapasitas.
- Booking expired tidak lagi mengurangi kapasitas.
- Participant tidak dapat melihat atau membatalkan booking pengguna lain.

### 6.5 Pembayaran sandbox dan webhook

- Participant dapat memulai checkout untuk booking pending miliknya.
- Sistem menyimpan referensi pembayaran dari provider sandbox.
- Webhook memverifikasi signature/keaslian event sesuai provider.
- Pemrosesan webhook bersifat idempotent.
- Pembayaran berhasil mengubah booking menjadi `confirmed` hanya jika booking masih valid.
- Pembayaran gagal atau kedaluwarsa tidak mengonfirmasi booking.
- Raw identifier event webhook disimpan untuk audit dan deduplikasi, tanpa menyimpan secret.

**Acceptance criteria**

- Webhook yang sama dikirim berulang menghasilkan status akhir yang sama.
- Webhook dengan signature tidak valid ditolak.
- Booking expired tidak berubah menjadi confirmed hanya karena webhook terlambat; kasus ini dicatat untuk penanganan manual/refund di luar MVP.
- Jumlah pembayaran harus cocok dengan total booking.

### 6.6 E-ticket dan check-in

- Booking confirmed memiliki `ticket_code` unik dan sulit ditebak.
- Participant dapat melihat e-ticket dan QR code.
- Organizer dapat memasukkan atau memindai `ticket_code` untuk check-in.
- Ticket hanya dapat di-check-in satu kali.
- Organizer hanya dapat check-in tiket untuk event miliknya.

**Acceptance criteria**

- QR tidak memakai ID booking berurutan sebagai kode tiket.
- Check-in kedua untuk tiket yang sama ditolak atau ditampilkan sebagai sudah digunakan.
- Tiket dari booking cancelled/expired tidak dapat di-check-in.

### 6.7 Dashboard organizer

- Organizer melihat daftar event miliknya.
- Organizer melihat jumlah booking berdasarkan status.
- Organizer melihat daftar peserta untuk event tertentu.
- Organizer melihat ringkasan penjualan sandbox.
- Data peserta dibatasi hanya untuk organizer pemilik event.

### 6.8 Email konfirmasi

- Email dikirim setelah booking confirmed.
- Email berisi nama event, waktu, timezone, lokasi/tautan, dan tautan e-ticket.
- Kegagalan email tidak membatalkan booking confirmed; kegagalan dicatat dan dapat dicoba ulang.

## 7. Kebutuhan nonfungsional

### Keamanan

- Validasi semua input di backend; validasi frontend hanya untuk pengalaman pengguna.
- Gunakan parameterized query/ORM secara aman.
- Terapkan rate limiting pada auth, booking, checkout, dan webhook sesuai kebutuhan.
- Jangan commit secret; gunakan environment variable dan GitHub Secrets.
- Terapkan CORS yang dibatasi ke origin frontend.
- Gunakan header keamanan dan konfigurasi cookie yang aman di production.
- Catat audit log untuk perubahan status penting tanpa mencatat kata sandi, token, atau secret.
- Aktifkan Dependabot dan pemindaian keamanan GitHub yang tersedia.

### Keandalan dan konsistensi

- Operasi booking, pembayaran, dan perubahan status penting harus transaksional.
- Webhook harus idempotent.
- Job expiry harus aman dijalankan berulang.
- Error API memakai format konsisten, misalnya `{ code, message, details }`.

### Kualitas dan maintainability

- TypeScript digunakan di frontend, backend, dan shared package.
- Kontrak API, enum, dan skema validasi bersama berada di `packages/shared` atau dihasilkan dari sumber yang sama.
- CI menjalankan lint, typecheck, test, dan build.
- Logika kapasitas, transisi status, dan webhook memiliki automated test.
- Keputusan teknis penting dicatat sebagai ADR singkat.

### Aksesibilitas dan UX

- Form memiliki label, pesan error, dan fokus keyboard yang jelas.
- UI memiliki loading, empty, success, dan error state.
- Waktu event selalu ditampilkan bersama timezone.
- Alur booking dapat diselesaikan di layar mobile.

## 8. Model data awal

| Entitas | Field inti |
|---|---|
| `users` | `id`, `name`, `email`, `password_hash`, `role`, timestamps |
| `events` | `id`, `organizer_id`, `title`, `slug`, `description`, `location`, `starts_at`, `ends_at`, `timezone`, `capacity`, `ticket_price`, `status`, timestamps |
| `bookings` | `id`, `event_id`, `participant_id`, `quantity`, `total_amount`, `status`, `expires_at`, `ticket_code`, timestamps |
| `payments` | `id`, `booking_id`, `provider`, `provider_reference`, `amount`, `status`, `provider_event_id`, timestamps |
| `check_ins` | `id`, `booking_id`, `checked_in_by`, `checked_in_at` |

Catatan:

- Gunakan tipe uang yang tidak menimbulkan kesalahan floating point.
- `ticket_code` harus unik dan tidak mudah ditebak.
- Tambahkan unique constraint untuk deduplikasi webhook dan check-in.
- Indeks database dibuat berdasarkan query nyata, terutama slug event, organizer, participant, status booking, dan waktu expiry.

## 9. Draf kontrak API

Semua endpoint memakai prefix `/api/v1`.

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

### Event publik

- `GET /events`
- `GET /events/:slug`

### Event organizer

- `POST /organizer/events`
- `GET /organizer/events`
- `GET /organizer/events/:id`
- `PATCH /organizer/events/:id`
- `POST /organizer/events/:id/publish`
- `POST /organizer/events/:id/cancel`
- `GET /organizer/events/:id/bookings`

### Booking participant

- `POST /events/:id/bookings`
- `GET /me/bookings`
- `GET /me/bookings/:id`
- `POST /me/bookings/:id/cancel`
- `POST /me/bookings/:id/checkout`

### Pembayaran dan check-in

- `POST /webhooks/payments/:provider`
- `POST /organizer/check-ins`

Detail request/response disepakati sebelum frontend dan backend mengerjakan fitur yang sama. Perubahan kontrak diperbarui bersama shared types/skema dan dibahas di Pull Request terkait.

## 10. Pembagian kerja

### Ghuru

- NestJS API dan struktur backend.
- PostgreSQL, model data, migration, dan transaction.
- Auth, otorisasi, dan keamanan.
- Logika booking, kapasitas, pembayaran, webhook, dan check-in.
- GitHub Actions, CI/CD, dan deployment backend/database.

### Teman frontend

- Next.js dan UI/UX.
- Halaman publik, auth, dashboard organizer, booking, pembayaran, dan e-ticket.
- Integrasi API dan penanganan loading/empty/error state.
- Aksesibilitas dan responsivitas.

### Bersama

- PRD, scope MVP, dan prioritas backlog.
- Kontrak API dan shared types.
- Code review.
- Pengujian alur inti.
- README dan studi kasus portfolio.

## 11. Roadmap MVP

Estimasi memakai ritme Ghuru 5–10 jam per minggu. Kecepatan teman frontend belum diketahui, sehingga roadmap dinyatakan dalam milestone, bukan tanggal pasti.

### Milestone 0 — Fondasi tim dan repository

**Tujuan:** Kedua aplikasi berjalan lokal dan workflow kolaborasi siap.

- Inisialisasi monorepo `apps/web`, `apps/api`, dan `packages/shared`.
- PostgreSQL lokal dengan Docker Compose.
- Konfigurasi lint, format, typecheck, dan test dasar.
- GitHub Actions CI: install, lint, typecheck, test, build.
- Template issue dan Pull Request.
- README awal dan panduan menjalankan proyek.
- Branch protection dan aturan review.

**Selesai jika:** Pull Request contoh dapat melewati CI dan kedua aplikasi dapat dijalankan dari instruksi README.

### Milestone 1 — Auth dan manajemen event

**Tujuan:** Organizer dapat membuat event dan pengunjung dapat melihatnya.

- Register, login, logout, sesi, dan role guard.
- CRUD event organizer.
- Publish/cancel event.
- Daftar dan detail event publik.
- Dashboard organizer dan form event.
- Test otorisasi dan transisi status event.

**Selesai jika:** Organizer dapat membuat lalu mempublikasikan event, dan pengunjung dapat melihat event tersebut tanpa login.

### Milestone 2 — Booking dan kapasitas

**Tujuan:** Participant dapat memesan tempat tanpa risiko overbooking.

- Pembuatan booking pending dalam transaction.
- Perhitungan sisa kapasitas.
- Expiry dan pembatalan booking.
- Daftar booking participant.
- UI alur booking.
- Uji request booking bersamaan.

**Selesai jika:** Uji konkurensi membuktikan kapasitas tidak terlampaui dan booking expired melepaskan tempat.

### Milestone 3 — Pembayaran sandbox, e-ticket, dan check-in

**Tujuan:** Alur inti selesai dari booking sampai peserta hadir.

- Checkout pembayaran sandbox.
- Webhook terverifikasi dan idempotent.
- E-ticket QR.
- Email konfirmasi.
- Check-in organizer.
- Dashboard peserta dan ringkasan penjualan.

**Selesai jika:** Participant dapat membayar sandbox, menerima e-ticket, dan organizer dapat melakukan check-in satu kali.

### Milestone 4 — Portfolio-ready dan deployment demo

**Tujuan:** Proyek layak ditampilkan dan diceritakan sebagai portfolio.

- Polish UI dan state antarmuka.
- Audit keamanan dasar dan rate limiting.
- Seed data dan akun demo.
- Deployment web, API, dan database.
- CD setelah CI lulus.
- Diagram arsitektur, ADR, README final, video demo, dan studi kasus.

**Selesai jika:** Orang lain dapat membuka demo, memakai akun contoh, menyelesaikan alur inti, dan memahami keputusan teknis dari README.

### Estimasi total

Sekitar **7–12 minggu** pada ritme yang direncanakan, dengan catatan scope tidak melebar dan kedua anggota tim dapat bekerja paralel. Tanpa deadline kaku, kualitas alur inti dan konsistensi pengerjaan lebih penting daripada mengejar tanggal.

## 12. Workflow GitHub dan Definition of Done

- `main` selalu dalam keadaan dapat dijalankan.
- Satu issue dikerjakan dalam satu branch, misalnya `feat/api-event-crud`.
- Setiap perubahan masuk melalui Pull Request.
- Pull Request wajib lulus CI dan direview anggota tim lain sebelum merge.
- Issue berisi tujuan, acceptance criteria, dan hal yang tidak termasuk.
- Keputusan teknis penting dicatat di `docs/adr/`.

Sebuah issue selesai jika:

- acceptance criteria terpenuhi;
- lint, typecheck, test terkait, dan build lulus;
- tidak ada secret di repository;
- perubahan API dan shared contract diperbarui;
- UI memiliki state yang masuk akal;
- Pull Request sudah direview dan di-merge.

## 13. Risiko dan mitigasi

| Risiko | Mitigasi |
|---|---|
| Scope creep pembayaran/refund | Gunakan sandbox, tunda refund otomatis, kunci alur inti |
| Overbooking saat request bersamaan | Database transaction, locking/update atomik, uji konkurensi |
| Webhook ganda atau terlambat | Idempotency, unique constraint, aturan status eksplisit |
| Frontend dan backend tidak sinkron | Kontrak API dan shared types disepakati sebelum implementasi |
| Proyek berhenti di tengah | Milestone kecil, demo yang selalu dapat dijalankan, tanpa deadline yang memicu lembur |
| Secret bocor | Environment variable, GitHub Secrets, `.gitignore`, secret scanning |
| Perbedaan timezone | Simpan UTC, simpan timezone event, tampilkan timezone di UI |

## 14. Keputusan yang masih terbuka

1. Platform deployment web, API, dan PostgreSQL.
2. Identitas visual.
3. Batas waktu booking pending dan batas jumlah tiket per booking.

Keputusan deployment dapat ditunda sampai Milestone 2 selesai agar tim tidak tersangkut terlalu lama pada pilihan infrastruktur.

## 15. Langkah berikutnya

1. Ghuru dan teman frontend membaca PRD ini dan menandai bagian yang belum disepakati.
2. Buat repository GitHub dan undang teman sebagai collaborator.
3. Buat Milestone 0 beserta issue fondasinya.
4. Target sesi pertama: `apps/web` dan `apps/api` berjalan lokal serta CI pertama hijau.
