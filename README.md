# QA Kain Batik Tulis Lasem — Analisis dan Pengujian Website

## 📊 DASHBOARD PROYEK

| Informasi | Keterangan |
|---|---|
| Nama Proyek | QA Kain Batik Tulis Lasem |
| Objek Pengujian | Website Kain Batik Tulis Lasem |
| Website | https://kainbatiktulislasem.com/ |
| Kelompok | 8 |
| Mata Kuliah | Testing & QA Perangkat Lunak |
| Program Studi | Teknik Informatika |
| Universitas | Universitas Pamulang |
| Status Proyek | Dalam Proses |

### Ringkasan Progres Pengujian

| No | Tahapan Pengujian | Status |
|---|---|---|
| 1 | Analisis Aplikasi | Selesai |
| 2 | Standar dan Referensi ISO | Selesai (4 standar dirangkum; tinggal review PJ) |
| 3 | Test Plan | Dokumen Tersedia |
| 4 | Manual Testing Black-box | Dalam Proses (15 skenario: 7 Pass, 1 Partial, 2 Fail, 2 Blocked, 3 Not Run) |
| 5 | Manual Testing White-box | Dalam Proses (inventaris JS dan flow graph add() selesai; 1 dari 3 basis path teruji) |
| 6 | Manual Testing Grey-box | Dalam Proses (struktur form teramati; uji sesi belum) |
| 7 | Pengujian Non-fungsional | Dalam Proses (observasi pasif selesai; Lighthouse dan Firefox belum) |
| 8 | Automated Testing | Skrip siap, belum dijalankan |
| 9 | Defect Report | Dalam Proses (12 defect tercatat) |
| 10 | Wawancara QA Profesional | Pedoman siap; wawancara belum dilaksanakan |
| 11 | Justifikasi Jurnal SINTA 1–3 | Dalam Proses |
| 12 | Laporan Akhir | Belum Selesai |

### Pembagian Tugas Anggota

| No | Nama | NIM | Tanggung Jawab |
|---|---|---|---|
| 1 | Ridwan Abdillah | 231011400151 | Ketua, Test Plan, White-box, Integrasi Laporan |
| 2 | Rayhan Numa Shaquille Then | 231011400156 | Black-box Manual Testing |
| 3 | Saviola Dwi Saputra | 231011400200 | Grey-box, Non-fungsional, Defect Report, Wawancara |
| 4 | Zulkifli | 231011401781 | Automated Testing dan Koordinasi Jurnal |

### Fokus Pengujian Black-box

Pengujian dilakukan dari sisi pengguna untuk memastikan fungsi website berjalan sesuai kebutuhan. ID mengikuti [test case Rayhan](04-manual-testing/blackbox/test-cases-rayhan.md); hasilnya di [hasil observasi black-box](04-manual-testing/blackbox/hasil-observasi-pasif.md).

| Kode | Fitur yang Diuji | Status |
|---|---|---|
| BB-001 | Katalog Produk | Pass |
| BB-002 | Pencarian Produk (valid dan tidak ditemukan) | Pass |
| BB-003 | Detail Produk | Partial |
| BB-004 | Tambah ke Keranjang | Fail? (perlu reproduksi) |
| BB-005 – BB-006 | Ubah dan Hapus Item Keranjang | Blocked |
| BB-007 | Registrasi Member | Not Run (CAPTCHA) |
| BB-008 | Login Tidak Valid | Not Run |
| BB-009 | Validasi Form Kosong (form login) | Pass |
| BB-010 | Checkout | Not Run |
| BB-011 – BB-012 | Halaman 404 dan Halaman Statis | Pass |
| BB-013 | Jumlah Melebihi Stok | Fail |
| BB-014 | Produk Stok Habis | Pass |

### Navigasi Dokumentasi

| Folder | Keterangan |
|---|---|
| [00-admin](00-admin/) | Administrasi dan pembagian tugas |
| [01-analisis-aplikasi](01-analisis-aplikasi/) | Analisis aplikasi |
| [02-standar-referensi](02-standar-referensi/) | Referensi standar pengujian |
| [03-test-plan](03-test-plan/) | Rencana pengujian |
| [04-manual-testing](04-manual-testing/) | Pengujian manual |
| [05-automated-testing](05-automated-testing/) | Pengujian otomatis |
| [06-defect-report](06-defect-report/) | Laporan kesalahan ([defect log](06-defect-report/defect-log.md)) |
| [07-wawancara](07-wawancara/) | Dokumentasi wawancara |
| [08-justifikasi-jurnal](08-justifikasi-jurnal/) | Referensi jurnal ilmiah |
| [09-laporan-akhir](09-laporan-akhir/) | Laporan akhir |

---

## STATUS PROYEK

Proyek QA Kain Batik Tulis Lasem dilaksanakan untuk mengevaluasi kualitas website melalui pengujian manual dan otomatis. Seluruh hasil pengujian akan didokumentasikan dalam repository GitHub sebagai bukti pelaksanaan kegiatan.

**Catatan:** Status tahapan harus diperbarui berdasarkan hasil pekerjaan dan bukti pengujian yang benar-benar sudah tersedia.

---

## 📌 EVALUASI DAN TINDAK LANJUT PROYEK

### 1. Evaluasi Progres (per 12 Desember 2026)

Tahap analisis aplikasi dan ringkasan empat standar ISO telah selesai, dan Test Plan tersedia. Pengujian manual baru mencakup observasi pasif (halaman publik, struktur form, header respons, inventaris JavaScript) serta uji keranjang dan stok. Pengujian yang memerlukan pengiriman form, akun, CAPTCHA, atau transaksi belum dijalankan. Skrip otomasi sudah ditulis tetapi belum dieksekusi. Wawancara belum dilaksanakan.

### 2. Temuan Sementara

Rincian lengkap ada di [defect log](06-defect-report/defect-log.md) (12 defect). Beberapa yang terpenting:

| ID | Temuan | Status verifikasi |
|---|---|---|
| DEF-010 | Keranjang tampil kosong setelah popup "berhasil ditambahkan" | Perlu direproduksi di browser biasa |
| DEF-011 | Jumlah melebihi stok tidak dibatasi di tampilan | Validasi server belum diuji |
| DEF-004 | Berat produk 3W0xx tertulis 0.5 gram, produk lain 500 gram | Terbaca dari halaman; dampak ongkir belum diuji |
| DEF-003 | Versi PHP 7.4.33 terlihat pada header respons | Dasar dukungan versi perlu dikutip dari sumber resmi |

### 3. Rencana Tindak Lanjut

| No | Kegiatan | PJ |
|---|---|---|
| 1 | Reproduksi DEF-010 dan lanjutkan BB-005, BB-006 di browser biasa dengan screenshot | Rayhan |
| 2 | Eksekusi registrasi, login, validasi form kosong, dan checkout sampai sebelum konfirmasi akhir, dengan data dummy | Rayhan |
| 3 | Eksekusi sisa basis path jcart.js (lihat [jcart-flow-graph](04-manual-testing/whitebox/jcart-flow-graph.md)) setelah DEF-010 direproduksi | Ridwan |
| 4 | Uji grey-box: cookie sesi, request ongkir, validasi klien vs server (input wajar) | Saviola |
| 5 | Lighthouse, uji Firefox, dan viewport mobile | Saviola |
| 6 | Jalankan skrip Playwright (`npm test`) dan simpan hasil di `05-automated-testing/hasil/` | Zulkifli |
| 7 | Wawancara QA profesional (min. 3 tahun), lalu isi transkrip yang disetujui narasumber | Saviola |
| 8 | Justifikasi metode dengan jurnal SINTA 1–3 (cek peringkat langsung di portal SINTA) | Zulkifli, semua anggota |
| 9 | Integrasi laporan akhir | Ridwan |

### 4. Kesimpulan Sementara

Kualitas website belum dapat disimpulkan secara menyeluruh karena sebagian besar alur transaksi belum teruji. Temuan awal menunjukkan masalah pada konsistensi data produk, batas stok, dan kemungkinan masalah keranjang. Kesimpulan akhir hanya akan ditulis dari test case yang sudah dieksekusi dan memiliki bukti.

**Target akhir:** Menghasilkan dokumentasi pengujian perangkat lunak yang sistematis, terukur, dan sesuai dengan tahapan Software Quality Assurance (QA).
