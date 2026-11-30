# Panduan Kerja Anggota Kelompok 8

Panduan ini untuk anggota yang **belum terbiasa dengan GitHub maupun QA website**. Baca sekali dari atas sampai bawah (± 20 menit), lalu pakai bagian yang relevan setiap hari.

Daftar isi:
1. [Perintah dosen & siapa yang mengerjakan](#1-perintah-dosen--siapa-yang-mengerjakan)
2. [Persiapan akun (sekali saja)](#2-persiapan-akun-sekali-saja)
3. [Cara kerja di GitHub lewat browser](#3-cara-kerja-di-github-lewat-browser)
4. [Rutinitas harian](#4-rutinitas-harian)
5. [Dasar QA yang perlu dipahami](#5-dasar-qa-yang-perlu-dipahami)
6. [Panduan per anggota](#6-panduan-per-anggota)
7. [Mencari & mengecek jurnal SINTA](#7-mencari--mengecek-jurnal-sinta)
8. [Wawancara QA profesional](#8-wawancara-qa-profesional)
9. [Batasan pengujian (wajib dipatuhi)](#9-batasan-pengujian-wajib-dipatuhi)
10. [Masalah yang sering terjadi](#10-masalah-yang-sering-terjadi)

---

## 1. Perintah dosen & siapa yang mengerjakan

| # | Perintah dosen | Dikerjakan di | Penanggung jawab | Selesai bila |
|:-:|---|---|---|---|
| 1 | Pilih web/app milik orang lain, bisnis menengah ke bawah, buatan komunitas/perusahaan | `01-analisis-aplikasi/` | Ridwan | Profil, alasan pemilihan, dan bukti skala bisnis tertulis |
| 2 | Dokumentasi testing & QA sesuai ISO/IEEE terbitan 2022–2026 | `02-standar-referensi/` | Semua (1 standar per orang) | 4 ringkasan standar + tabel tahun terbit |
| 3 | Testing manual (white-box, black-box, grey-box) dan otomatis dari awal sampai akhir | `03-test-plan/`, `04-manual-testing/`, `05-automated-testing/`, `06-defect-report/` | Ridwan (white), Rayhan (black), Saviola (grey + non-fungsional), Zulkifli (otomatis) | Test plan, test case, hasil eksekusi + bukti, defect log |
| 4 | Wawancara QA/tester berpengalaman ≥ 3 tahun | `07-wawancara/` | Saviola (pertanyaan dari semua) | Pedoman, persetujuan narasumber, transkrip, analisis |
| 5 | Laporan di GitHub dalam 1 direktori | Repo ini, `09-laporan-akhir/` | Ridwan (integrasi), semua menulis bab masing-masing | `laporan.md` + PDF, README rapi |
| 6 | Alasan memakai metode, dari jurnal SINTA 1–3 | `08-justifikasi-jurnal/` | Zulkifli (koordinator), semua mencari 3 jurnal | Tabel jurnal + paragraf justifikasi per metode |

Jadwal hari per hari ada di [`00-admin/jadwal.md`](jadwal.md).

---

## 2. Persiapan akun (sekali saja)

1. **Punya akun GitHub.** Daftar di https://github.com/signup bila belum.
2. **Verifikasi email.** Buka *Settings → Emails*; pastikan email Anda berstatus *Verified*. Commit hanya tercatat atas nama Anda bila emailnya terdaftar di akun.
3. **Terima undangan collaborator.** Pemilik repo mengundang Anda; undangan datang lewat email atau notifikasi GitHub. Klik **Accept invitation**. Tanpa ini Anda tidak bisa mengubah isi repo.
4. **Kirim username GitHub ke grup**, lalu isi baris Anda di [`00-admin/anggota.md`](anggota.md) (ini commit pertama Anda).
5. **Browser Google Chrome** terpasang (untuk DevTools dan Lighthouse).

Tidak perlu install Git untuk sebagian besar tugas — semuanya bisa lewat browser (bagian 3). Hanya Zulkifli yang perlu install Python untuk pengujian otomatis.

---

## 3. Cara kerja di GitHub lewat browser

### 3.1 Membuat file baru

1. Buka repo → masuk ke folder tujuan (mis. `02-standar-referensi`).
2. Klik **Add file → Create new file**.
3. Isi nama file, mis. `25010.md`. Tulis isi dalam format Markdown (lihat 3.6).
4. Klik **Commit changes…** (tombol hijau kanan atas).
5. Isi **Commit message** sesuai format: `docs(standar): ringkasan awal ISO 25010`.
6. Pilih salah satu:
   - **Commit directly to the main branch** — untuk perubahan kecil di file milik Anda sendiri.
   - **Create a new branch for this commit and start a pull request** — untuk pekerjaan yang perlu di-review anggota lain (test plan, test case, bab laporan).
7. Klik **Commit changes** / **Propose changes**.

### 3.2 Mengubah file yang sudah ada

Buka file → ikon **pensil (Edit this file)** → ubah → **Commit changes…** → isi pesan → simpan.
Satu bagian selesai = satu commit. Jangan menumpuk semua perubahan sehari dalam satu commit, dan jangan membuat commit tanpa perubahan berarti.

### 3.3 Mengunggah screenshot bukti

1. Masuk folder bukti, mis. `04-manual-testing/blackbox/bukti/` (bila belum ada, buat file `04-manual-testing/blackbox/bukti/README.md` dulu).
2. **Add file → Upload files** → seret gambar → commit message: `test(blackbox): bukti BB-REG-003`.
3. Nama file: `<ID-test-case>_<keterangan>.png`, mis. `BB-REG-003_email-tanpa-at.png`.
4. Tampilkan di dokumen dengan: `![BB-REG-003](bukti/BB-REG-003_email-tanpa-at.png)`

### 3.4 Pull Request (PR) & review

- Setelah memilih *Create a new branch…*, GitHub membuka halaman PR. Isi ringkasan, klik **Create pull request**.
- Di kanan, **Reviewers** → pilih anggota yang dijadwalkan me-review.
- **Yang me-review:** buka tab **Pull requests** → pilih PR → **Files changed** → beri komentar → **Review changes → Approve** (atau *Request changes*).
- **Merge:** klik panah di samping tombol merge → pilih **Create a merge commit** atau **Rebase and merge**. **Jangan pilih *Squash and merge*** — commit Anda akan dilebur menjadi satu.

### 3.5 Format pesan commit

`tipe(area): deskripsi singkat` — tipe: `docs` (dokumen), `test` (test case/hasil), `feat` (skrip otomasi baru), `fix` (perbaikan), `chore` (rapikan/struktur), `ci` (GitHub Actions).
Contoh di kolom *Pesan commit* spreadsheet jadwal dan di [`CONTRIBUTING.md`](../CONTRIBUTING.md).

### 3.6 Markdown singkat

```markdown
# Judul besar
## Sub judul
**tebal**, *miring*, `kode`
- butir daftar
1. daftar bernomor
[teks tautan](https://contoh.com)

| Kolom 1 | Kolom 2 |
|---|---|
| isi | isi |
```

Klik tab **Preview** saat mengedit untuk melihat hasilnya.

---

## 4. Rutinitas harian

1. Buka spreadsheet jadwal / [`jadwal.md`](jadwal.md), lihat baris Anda hari ini (5–10 aktivitas).
2. Kerjakan satu aktivitas → commit → lanjut aktivitas berikutnya. Sebar sepanjang hari, jangan semua di jam yang sama.
3. Review PR yang ditugaskan kepada Anda.
4. Centang kolom **Selesai** di spreadsheet untuk tiap aktivitas yang sudah di-commit.
5. Sebelum tidur: cek profil GitHub Anda → *contribution graph* hari ini harus berwarna.

Kalau terhambat (mis. menunggu narasumber), kerjakan aktivitas hari berikutnya — jangan membuat commit kosong.

---

## 5. Dasar QA yang perlu dipahami

### 5.1 Istilah

| Istilah | Arti singkat |
|---|---|
| Test case | Satu skenario uji: langkah, data, hasil yang diharapkan |
| Expected result | Perilaku yang seharusnya terjadi |
| Actual result | Perilaku yang benar-benar terjadi saat diuji |
| Pass / Fail | Actual = expected → Pass; berbeda → Fail (lalu dicatat sebagai defect) |
| Defect / bug | Perilaku yang tidak sesuai harapan |
| Severity | Seberapa parah dampaknya (kritis, tinggi, sedang, rendah) |
| Bukti | Screenshot/log yang membuktikan test benar-benar dijalankan |

### 5.2 Format test case (dipakai semua anggota)

| ID | Modul | Skenario | Langkah | Data uji | Expected | Actual | Status | Bukti |
|---|---|---|---|---|---|---|---|---|
| BB-REG-003 | Registrasi | Email tanpa "@" ditolak | 1. Buka /daftar 2. Isi semua field 3. Email `ujiqa.gmail.com` 4. Klik Daftar | email: `ujiqa.gmail.com` | Muncul pesan email tidak valid, akun tidak dibuat | _(diisi saat eksekusi)_ | _(Pass/Fail)_ | `bukti/BB-REG-003_...png` |

Kode ID: `BB` black-box, `WB` white-box, `GB` grey-box, `NF` non-fungsional, `AT` otomatis; lalu modul (`REG`, `LOG`, `CARI`, `KRJ`, `ONG`, `CO`) dan nomor.

**Jangan mengisi Actual/Status sebelum test benar-benar dijalankan.** Test yang tidak sempat dijalankan ditulis *Not Run* beserta alasannya.

### 5.3 Teknik black-box

| Teknik | Cara pakai | Contoh di situs ini |
|---|---|---|
| Equivalence Partitioning (EP) | Bagi input menjadi kelompok valid & tidak valid; uji 1 wakil tiap kelompok | Email: valid (`a@b.com`), tanpa `@`, kosong, sudah terdaftar |
| Boundary Value Analysis (BVA) | Uji di batas: min−1, min, max, max+1 | Panjang password, panjang no. HP, jumlah barang di keranjang (0, 1, stok, stok+1) |
| Decision table | Tabel kombinasi kondisi → hasil | Lupa password: email terdaftar/tidak × format valid/tidak |
| State transition | Uji perpindahan status | Keranjang kosong → berisi → checkout → menunggu pembayaran |

### 5.4 White-box (kode sisi browser + inti WordPress)

1. Chrome → klik kanan → **Inspect** → tab **Sources** → cari file JavaScript milik situs (form daftar, keranjang, cek ongkir).
2. Pilih satu fungsi → gambar **flow graph** (simpul = pernyataan/keputusan, panah = alur).
3. Hitung **cyclomatic complexity**: `V(G) = E − N + 2` (E = jumlah panah, N = jumlah simpul), atau `jumlah keputusan (if/else, loop) + 1`.
4. Tulis **basis path**: sebanyak V(G) jalur independen; buat satu test case per jalur, lalu jalankan.
5. Inti WordPress 6.8.13 bisa diunduh dari situs resmi WordPress/GitHub; review fungsi registrasi, login, dan reset password. Kode tema toko tertutup → tulis sebagai batasan.

### 5.5 Grey-box

Chrome DevTools → tab **Network** → centang *Preserve log* → lakukan aksi (daftar, login, tambah keranjang, cek ongkir). Catat: URL request, method (GET/POST), status code, parameter yang dikirim, isi respons. Bandingkan apa yang ditolak di browser dengan respons server — **hanya dengan input wajar**, tanpa mengubah request secara manual.

### 5.6 Non-fungsional

- **Performa/aksesibilitas:** DevTools → tab **Lighthouse** → *Analyze page load* → simpan skor & screenshot.
- **Security header (pasif):** Network → klik request halaman → *Response Headers* → cek ada/tidaknya `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`.
- **Kompatibilitas:** jalankan alur utama di Chrome, Firefox, dan mode HP (DevTools → ikon *device toolbar*).

### 5.7 Menulis defect

Catat di [`06-defect-report/defect-log.md`](../06-defect-report/) memakai template Saviola: ID defect, ID test case, modul, langkah reproduksi, expected, actual, severity, bukti. Contoh temuan awal yang sudah terlihat: halaman `/my-account` menampilkan teks mentah `[woocommerce_my_account]`; berat produk tertulis 0,5 gram untuk kain 105×235 cm.

---

## 6. Panduan per anggota

### Ridwan — ketua, test plan, white-box, integrasi laporan
- Hari 1: push kerangka repo, ringkasan ISO/IEC/IEEE 29119-1:2022, profil & alur aplikasi.
- Hari 2: test plan (ruang lingkup, risiko, kriteria masuk/keluar, lingkungan, jadwal) — bagian metode diisi anggota lain lewat PR.
- Hari 3–4: white-box (bagian 5.4), merge PR anggota.
- Hari 5: satukan bab-bab menjadi `09-laporan-akhir/laporan.md`, ekspor PDF, release v1.0.

### Rayhan — black-box manual
- Hari 1: ringkasan ISO/IEC 25010:2023 (9 karakteristik kualitas), 3 jurnal SINTA tentang black-box.
- Hari 2: requirement per modul, lalu test case EP/BVA/decision table (bagian 5.2–5.3).
- Hari 3–4: jalankan semua test case, unggah bukti, catat defect, retest.
- Hari 5: bab hasil black-box di laporan.

### Saviola — grey-box, non-fungsional, defect log, wawancara
- **Hari 1: mulai cari narasumber hari ini juga** (bagian 8), ringkasan ISO/IEC 25040:2024.
- Hari 2: template defect report, test case grey-box.
- Hari 3: grey-box & non-fungsional (bagian 5.5–5.6).
- Hari 4: wawancara + transkrip, konsolidasi semua defect.
- Hari 5: bab grey-box, non-fungsional, dan wawancara di laporan.

### Zulkifli — pengujian otomatis, koordinator jurnal
- Hari 1: ringkasan ISO/IEC/IEEE 29119-5:2024 (keyword-driven testing), siapkan proyek otomasi:
  ```bash
  # install Python 3 dari python.org (centang "Add to PATH"), lalu di Command Prompt:
  pip install robotframework robotframework-seleniumlibrary
  ```
  Contoh tes pertama `05-automated-testing/tests/beranda.robot`:
  ```robotframework
  *** Settings ***
  Library    SeleniumLibrary

  *** Variables ***
  ${URL}    https://kainbatiktulislasem.com/

  *** Test Cases ***
  AT-BRD-001 Beranda Dapat Dibuka
      Open Browser    ${URL}    chrome
      Set Selenium Speed    1s
      Title Should Be    Kain Batik Tulis Lasem - Kain Batik Tulis Lasem
      [Teardown]    Close Browser
  ```
  Jalankan: `robot -d 05-automated-testing/hasil 05-automated-testing/tests` → hasil `report.html` & `log.html` diunggah sebagai bukti.
- Hari 2–3: tes pencarian, login (kredensial di file `.env`, **jangan di-commit**), keranjang, cek ongkir, checkout sampai sebelum konfirmasi.
- Hari 4: rekap hasil, gabungkan tabel jurnal semua anggota, tulis justifikasi metode.
- Hari 5: bab otomasi & bab justifikasi metode di laporan.
- Alternatif bila Robot Framework terlalu sulit: konfigurasi Playwright di `arsip/keke-craft/05-automation/` bisa dipakai ulang.

---

## 7. Mencari & mengecek jurnal SINTA

1. Cari artikel di **Google Scholar** atau **Garuda** dengan kata kunci, mis. `black box testing equivalence partitioning`, `white box testing basis path`, `pengujian otomatis selenium`, `ISO 25010 evaluasi website`.
2. Pilih artikel **terbitan 2022–2026**.
3. Cek peringkat jurnalnya di portal resmi **https://sinta.kemdiktisaintek.go.id/journals** → ketik nama jurnal → lihat label **Sinta 1 / 2 / 3** dan riwayat akreditasi di tahun terbit artikel.
4. Catat di tabel `08-justifikasi-jurnal/`:

| Judul | Penulis | Tahun | Jurnal | Peringkat SINTA | DOI/URL | Metode | Temuan | Relevansi untuk kelompok |
|---|---|---|---|---|---|---|---|---|

5. **Jangan mencantumkan jurnal yang belum Anda buka dan cek sendiri.** Jurnal Sinta 4–6 tidak memenuhi syarat.
6. Tulis ringkasan dengan kata-kata sendiri; kutipan langsung maksimal satu kalimat pendek per artikel.

---

## 8. Wawancara QA profesional

1. **Kriteria narasumber:** bekerja sebagai QA/tester minimal 3 tahun (minta konfirmasi riwayat kerja, mis. profil LinkedIn).
2. **Cari dari:** kenalan, alumni, rekan kantor, LinkedIn (kata kunci "QA Engineer" / "Software Tester"), komunitas QA di media sosial. Hubungi 3–5 orang sekaligus karena tidak semua membalas.
3. **Pesan ajakan:** perkenalan, tujuan tugas kuliah, durasi ± 30 menit, online/offline, jadwal pilihan.
4. **Sebelum wawancara:** minta persetujuan tertulis (nama, jabatan, boleh dikutip atau anonim, boleh direkam atau tidak).
5. **Pertanyaan:** gabungan dari semua anggota di `07-wawancara/pedoman.md` (pengalaman, proses QA di kantor, pemilihan teknik black/white/grey-box, kapan memakai otomasi, pendapat tentang temuan kita).
6. **Setelah wawancara:** tulis transkrip/ringkasan, kirim ke narasumber untuk disetujui, baru diunggah. **Rekaman tidak diunggah ke repo.**

---

## 9. Batasan pengujian (wajib dipatuhi)

Situs ini milik UMKM dan diuji **tanpa izin pemilik**, jadi lakukan hanya yang wajar dilakukan pengunjung:

| Boleh | Tidak boleh |
|---|---|
| Browsing, pencarian, cek ongkir, cek resi | Membuat pesanan palsu berulang |
| Daftar **1 akun** per orang dengan email sendiri | Memakai data pribadi orang lain |
| Login/logout, lupa password akun sendiri | Melewati/membobol captcha |
| Isi & ubah keranjang | Uji beban (load/stress test) |
| Checkout sampai **sebelum** konfirmasi akhir | Scan keamanan aktif (ZAP active, SQLMap, dsb.) |
| DevTools, Lighthouse, cek header (pasif) | Mengubah request secara manual untuk menembus validasi |
| Tes otomatis dengan jeda, dijalankan manual | Tes otomatis terjadwal/berulang terus |

---

## 10. Masalah yang sering terjadi

| Masalah | Solusi |
|---|---|
| Tidak bisa edit file (tombol pensil tidak ada) | Undangan collaborator belum diterima — cek email/notifikasi GitHub |
| Commit tidak muncul di grafik kontribusi | Email commit belum terdaftar/terverifikasi di *Settings → Emails*; atau commit masih di branch yang belum di-merge ke `main` |
| PR bentrok (*conflicts*) | Jangan mengedit bagian file yang sama dengan anggota lain di waktu bersamaan; minta Ridwan membantu menyelesaikan |
| Salah commit | Edit lagi file tersebut dan commit perbaikan (`fix: ...`); jangan menghapus riwayat |
| Situs tidak bisa dibuka | Catat waktu & screenshot sebagai temuan ketersediaan, coba lagi nanti |
| Bingung harus mengerjakan apa | Lihat jadwal hari ini; tanya di grup sebelum mengarang hasil |
