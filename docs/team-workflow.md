# Panduan Workflow Tim Temuara

> *Temukan event, amankan tempatmu.*

Panduan ini untuk Ghuru dan teman frontend-nya. Keduanya coding di VS Code dengan bantuan AI agent seperti Cline atau Muse. Tujuannya bukan hanya menyelesaikan Temuara, tetapi juga belajar teamwork: membagi pekerjaan, berkomunikasi lewat issue dan Pull Request, mereview kode pasangan, dan menjaga branch `main` selalu bisa dijalankan.

## 1. Gambaran besar

```text
PRD / Milestone
      ↓
GitHub Issue  ←  satu tugas kecil, satu penanggung jawab
      ↓
Branch sendiri  ←  contoh: feat/api-auth
      ↓
VS Code + Cline/Codex  ←  AI membantu menulis kode
      ↓
Test lokal  ←  lint, typecheck, test, build
      ↓
Pull Request  ←  pasangan tim mereview
      ↓
GitHub Actions CI  ←  pemeriksaan otomatis
      ↓
Merge ke main  ←  hanya jika review dan CI lulus
      ↓
git pull  ←  kedua laptop kembali sinkron
```

Prinsip utamanya:

- **GitHub adalah sumber kebenaran.** Keputusan penting ditulis di issue, PR, README, atau ADR, bukan hanya di chat.
- **Satu issue, satu branch, satu Pull Request.** Jangan mencampur beberapa fitur dalam satu PR besar.
- **AI membantu menulis kode, manusia bertanggung jawab atas hasilnya.** Jangan merge kode yang tidak bisa dijelaskan oleh pemilik PR.
- **`main` selalu bisa dijalankan.** Eksperimen dan kode setengah jadi tinggal di branch fitur.
- **PR kecil lebih baik.** PR yang mudah direview akan lebih cepat di-merge dan konfliknya lebih sedikit.

## 2. Pembagian peran

### Ghuru — backend dan delivery

- NestJS API di `apps/api`.
- PostgreSQL, Prisma, migration, dan transaction.
- Auth session cookie, otorisasi, dan keamanan.
- Logika booking, kapasitas, pembayaran, webhook, dan check-in.
- GitHub Actions, CI/CD, dan deployment.

### Teman frontend — pengalaman pengguna

- Next.js di `apps/web`.
- UI/UX, halaman publik, auth, dashboard, booking, dan e-ticket.
- Integrasi API serta loading, empty, success, dan error state.
- Aksesibilitas dan responsivitas.

### Bersama

- Scope MVP dan prioritas issue.
- Kontrak API dan shared types di `packages/shared`.
- Code review.
- Pengujian alur inti.
- README dan studi kasus portfolio.

Batas peran bukan tembok. Ghuru boleh membaca dan memberi masukan pada frontend, teman boleh membaca backend. Yang penting, satu issue tetap punya satu penanggung jawab utama agar tidak terjadi tabrakan.

## 3. File konteks bersama untuk AI agent

Agar Cline/Codex di laptop Ghuru dan laptop teman membaca aturan yang sama, repository Temuara sebaiknya memiliki:

```text
temuara/
├── AGENTS.md                  # instruksi utama untuk AI agent
├── README.md                  # cara menjalankan proyek
├── docs/
│   ├── prd.md                 # scope dan kebutuhan produk
│   └── adr/                   # catatan keputusan teknis
├── apps/
│   ├── web/                   # Next.js
│   └── api/                   # NestJS
└── packages/
    └── shared/                # types, enum, skema validasi
```

### Draf isi `AGENTS.md`

Salin dan sesuaikan draf berikut ke root repository:

```md
# Temuara — Instruksi untuk AI Agent

## Produk
Temuara adalah platform booking dan manajemen event untuk portfolio.
Alur inti: organizer membuat event, participant booking, pembayaran
sandbox terkonfirmasi lewat webhook, participant menerima e-ticket QR,
organizer melakukan check-in.

## Stack
- Frontend: Next.js + TypeScript di apps/web
- Backend: NestJS + TypeScript di apps/api
- Shared types/enum/validasi: packages/shared
- Database: PostgreSQL dengan Prisma
- Auth: server-side session cookie httpOnly
- CI/CD: GitHub Actions

## Aturan kerja
- Kerjakan hanya issue yang diminta. Jangan menambah fitur di luar scope.
- Jangan mengubah kontrak API atau packages/shared tanpa menyebutkannya
  secara eksplisit dalam ringkasan perubahan.
- Jangan commit secret, token, password, atau file .env asli.
- Validasi input selalu dilakukan di backend.
- Operasi booking dan pembayaran harus transaksional dan idempotent
  pada bagian webhook.
- Tambahkan atau perbarui test untuk logika kapasitas, transisi status,
  auth/otorisasi, dan webhook.
- UI wajib memiliki loading, empty, dan error state yang masuk akal.
- Setelah mengubah kode, jalankan lint, typecheck, test terkait, dan build.
- Ringkas perubahan, file yang disentuh, cara menguji, dan risiko yang tersisa.

## Definition of Done
Acceptance criteria issue terpenuhi, pemeriksaan lokal lulus, tidak ada
secret di repository, dokumentasi/kontrak yang terdampak diperbarui, dan
Pull Request siap direview manusia.
```

Jika Cline memakai file aturan tambahan, arahkan isinya untuk merujuk ke `AGENTS.md` yang sama. Jangan memelihara dua versi aturan yang bisa saling bertentangan.

## 4. Workflow harian

### A. Memilih issue

1. Buka GitHub Issues atau Projects.
2. Pilih issue dengan prioritas tertinggi yang belum diambil.
3. Assign issue ke diri sendiri.
4. Baca acceptance criteria dan hal yang secara eksplisit tidak termasuk.
5. Jika issue belum jelas, tanyakan di komentar issue sebelum coding.

Aturan praktis: satu orang sebaiknya hanya memegang satu issue aktif pada satu waktu.

### B. Membuat branch

Selalu mulai dari `main` terbaru:

```bash
git checkout main
git pull
git checkout -b feat/api-auth
```

Contoh nama branch:

- `feat/api-event-crud`
- `feat/web-event-list`
- `fix/booking-capacity`
- `chore/ci-cache`
- `docs/readme-setup`

### C. Coding dengan AI agent

1. Berikan konteks issue, acceptance criteria, dan batas scope.
2. Minta AI membuat rencana singkat sebelum mengubah banyak file.
3. Kerjakan dalam potongan kecil dan periksa diff-nya.
4. Minta AI menjelaskan bagian yang belum dipahami.
5. Jalankan aplikasi dan uji manual alur yang diubah.

Jangan menerima perubahan besar sekaligus tanpa membaca diff. Semakin besar diff, semakin sulit direview pasangan tim.

### D. Pemeriksaan lokal

Sebelum push, jalankan perintah yang disepakati tim. Contohnya:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Nama perintah final mengikuti `package.json` monorepo Temuara.

### E. Commit dan push

Gunakan pesan commit yang menjelaskan maksud perubahan:

```bash
git add .
git commit -m "feat(api): add session login endpoint"
git push -u origin feat/api-auth
```

Contoh pola: `feat`, `fix`, `test`, `docs`, `refactor`, `chore`.

### F. Pull Request

PR sebaiknya berisi:

- issue yang diselesaikan;
- ringkasan perubahan;
- cara menguji;
- screenshot/video untuk perubahan UI;
- perubahan kontrak API atau database, jika ada;
- risiko atau pekerjaan lanjutan, jika ada.

Minta review dari pasangan tim. Penulis PR tetap bertanggung jawab memperbaiki komentar review dan kegagalan CI.

### G. Review pasangan

Reviewer memeriksa:

- Apakah acceptance criteria terpenuhi?
- Apakah ada perubahan di luar scope?
- Apakah logika dan keamanan masuk akal?
- Apakah test cukup untuk bagian berisiko?
- Apakah kode bisa dipahami tanpa penjelasan lisan?
- Apakah UI memiliki state yang diperlukan?

Review yang baik spesifik dan sopan. Jelaskan alasan, bukan hanya menulis “ini salah”. Contoh: “Bagian ini bisa membuat dua booking lolos bersamaan karena kapasitas dicek di luar transaction. Bagaimana kalau pengecekan dan insert dibungkus transaction dengan locking?”

### H. Merge dan sinkronisasi

Merge hanya jika:

- reviewer menyetujui;
- CI hijau;
- konflik selesai;
- acceptance criteria terpenuhi.

Setelah merge, kedua anggota tim memperbarui `main` lokal:

```bash
git checkout main
git pull
```

## 5. Template prompt AI

Ganti bagian dalam kurung siku sebelum memakai template.

### 5.1 Memulai issue

```text
Baca AGENTS.md dan issue berikut. Kerjakan hanya scope issue ini.

Issue: [judul dan isi issue]
Acceptance criteria:
- [kriteria 1]
- [kriteria 2]

Batasan:
- Jangan mengubah [area yang tidak boleh disentuh].
- Jangan menambah fitur di luar acceptance criteria.
- Jika kontrak API/shared types perlu berubah, jelaskan dulu alasannya.

Sebelum menulis kode, buat rencana singkat berisi file yang akan diubah,
langkah implementasi, dan test yang akan ditambahkan. Setelah itu
implementasikan, jalankan lint/typecheck/test terkait/build, lalu ringkas
perubahan dan cara mengujinya.
```

### 5.2 Meminta AI menjelaskan kode

```text
Jelaskan perubahan pada file [nama file] seperti kepada rekan tim yang akan
mereview PR ini. Fokus pada tujuan perubahan, alur data, keputusan teknis,
edge case, dan bagian yang paling berisiko. Jangan mengubah kode.
```

Gunakan prompt ini sebelum membuka PR. Jika penjelasannya belum bisa dipahami, jangan merge dulu.

### 5.3 Review mandiri sebelum PR

```text
Review diff branch ini terhadap acceptance criteria issue [judul issue].
Cari bug, celah keamanan, perubahan di luar scope, test yang kurang, dan
bagian yang sulit dipahami reviewer. Urutkan temuan dari yang paling serius
dan sebutkan file/barisnya. Jangan langsung mengubah kode.
```

### 5.4 Memperbaiki kegagalan CI

```text
CI gagal dengan log berikut:

[tempel log yang relevan, hapus secret jika ada]

Jelaskan akar masalahnya, tunjukkan file yang menyebabkan kegagalan, lalu
buat perbaikan terkecil yang menyelesaikan masalah. Jangan menonaktifkan
test/lint dan jangan mengubah konfigurasi CI kecuali akar masalahnya memang
di konfigurasi. Setelah perbaikan, jalankan pemeriksaan yang sama secara lokal.
```

### 5.5 Menyiapkan kontrak API bersama

```text
Kami akan mengerjakan fitur [nama fitur] secara paralel: backend NestJS dan
frontend Next.js. Buat draf kontrak API yang mencakup endpoint, method,
request, response sukses, response error, enum status, aturan otorisasi, dan
edge case. Tandai keputusan yang harus disepakati manusia sebelum implementasi.
Jangan menulis kode fitur dulu.
```

### 5.6 Handoff saat berhenti di tengah

```text
Buat catatan handoff untuk issue [judul issue] berdasarkan kondisi branch saat
ini. Isinya: yang sudah selesai, yang belum selesai, file yang berubah,
perintah untuk menjalankan/menguji, masalah yang ditemui, dan langkah
berikutnya yang paling kecil. Tulis agar rekan tim bisa melanjutkan tanpa
bertanya dari awal.
```

Tempel handoff ini sebagai komentar issue atau PR, bukan hanya disimpan di chat pribadi.

## 6. Template issue

```md
## Tujuan
[Masalah atau hasil yang ingin dicapai]

## Acceptance criteria
- [ ] [Hasil yang dapat diamati]
- [ ] [Hasil yang dapat diamati]

## Tidak termasuk
- [Hal yang sengaja ditunda]

## Catatan teknis
[Kontrak API, model data, atau keputusan terkait]

## Cara menguji
[Langkah manual atau automated test]
```

## 7. Template Pull Request

```md
## Ringkasan
[Perubahan dan alasan]

## Issue terkait
Closes #[nomor issue]

## Cara menguji
- [ ] Lint
- [ ] Typecheck
- [ ] Test terkait
- [ ] Build
- [ ] Uji manual: [langkah]

## Dampak lain
- Kontrak API: [tidak ada / jelaskan]
- Database/migration: [tidak ada / jelaskan]
- Screenshot UI: [lampirkan jika relevan]

## Risiko dan lanjutan
[Hal yang perlu diperhatikan reviewer]
```

## 8. Ritme komunikasi tim

Karena tidak ada deadline kaku, ritme ringan lebih penting daripada rapat panjang.

- **Awal sesi:** tulis di issue/chat tim issue apa yang akan dikerjakan.
- **Saat terhalang lebih dari sekitar 30 menit:** tulis hambatan dan yang sudah dicoba, lalu minta bantuan pasangan atau Denki.
- **Akhir sesi:** update issue/PR dengan progres dan langkah berikutnya.
- **Seminggu sekali, sekitar 30 menit:** demo hasil, pilih issue berikutnya, bahas hambatan, dan putuskan perubahan scope jika ada.
- **Setiap keputusan teknis penting:** tulis ADR singkat di `docs/adr/`.

Contoh update async:

```text
Hari ini: API login selesai dan PR #12 siap direview.
Terhalang: cookie belum terkirim dari Next.js ke NestJS saat lokal.
Besok/langkah berikutnya: cek konfigurasi CORS credentials dan SameSite.
```

## 9. Menghindari konflik

- Jangan mengerjakan file yang sama pada waktu yang sama tanpa koordinasi.
- Sepakati kontrak API sebelum frontend dan backend mulai.
- Tarik `main` terbaru sebelum membuat branch.
- Buat PR kecil dan merge secara berkala; branch yang hidup terlalu lama lebih mudah konflik.
- Jika konflik terjadi, baca kedua versi dan pahami maksudnya. Jangan asal memilih “accept all” dari AI.
- Perubahan `packages/shared`, skema database, dan konfigurasi CI harus dikomunikasikan lebih awal karena berdampak ke dua sisi.

## 10. Peran Denki

Denki dapat membantu:

- menyusun PRD, milestone, dan issue;
- memecah fitur menjadi tugas kecil;
- membantu memilih keputusan teknis;
- mereview rencana, diff, atau PR yang dibagikan;
- membantu memahami error CI dan konflik Git;
- menyiapkan checklist demo dan studi kasus portfolio.

Cline/Codex di VS Code membantu implementasi langsung di repository lokal. Ghuru dan temannya tetap menjadi pengambil keputusan dan penanggung jawab kode yang di-merge.

## 11. Latihan teamwork pada Milestone 0

Milestone 0 adalah latihan workflow pertama:

1. Kerjakan inisialisasi monorepo bersama.
2. Ghuru mengambil scaffold NestJS dan PostgreSQL/Prisma.
3. Teman mengambil scaffold Next.js.
4. Masing-masing membuka PR dan mereview PR pasangan.
5. Ghuru menyiapkan CI pertama, teman mereviewnya.
6. Tutup milestone dengan demo: web tampil, API health membalas, database terhubung, dan PR contoh lulus CI.

Targetnya bukan kecepatan. Targetnya membuktikan kalian bisa membagi kerja, berkomunikasi, mereview, dan menyatukan hasil tanpa menginjak pekerjaan satu sama lain.

## 12. Checklist sebelum merge

- [ ] Issue dan acceptance criteria jelas.
- [ ] Branch hanya berisi satu tujuan.
- [ ] Diff sudah dibaca oleh penulis PR.
- [ ] Penulis PR bisa menjelaskan perubahan dan risikonya.
- [ ] Lint, typecheck, test terkait, dan build lulus.
- [ ] CI hijau.
- [ ] Pasangan tim sudah mereview.
- [ ] Tidak ada secret di repository.
- [ ] Kontrak API/dokumentasi yang terdampak sudah diperbarui.
- [ ] Setelah merge, issue ditutup dan `main` lokal diperbarui.
