# Jadwal Kerja Kelompok 8

Objek uji: https://kainbatiktulislasem.com/ · Periode: Senin 30 Nov – Jumat 4 Des 2026 · 5–10 aktivitas per anggota per hari.
Cara mengerjakan tiap aktivitas: lihat [Panduan Kerja Anggota](PANDUAN-ANGGOTA.md).

| Hari | Tanggal | Fase | Fokus |
|---|---|---|---|
| 1 | Sen, 30 Nov | Setup & kajian | Repo baru, ringkasan standar ISO, jurnal SINTA, mulai cari narasumber |
| 2 | Sel, 1 Des | Test plan & desain | Test plan, requirement, desain test case, kerangka otomasi |
| 3 | Rab, 2 Des | Eksekusi | Eksekusi manual & otomatis, white-box, defect log |
| 4 | Kam, 3 Des | Eksekusi, wawancara & analisis | Sisa eksekusi, wawancara QA, rekap, konsolidasi defect, justifikasi metode |
| 5 | Jum, 4 Des | Laporan akhir | Bab laporan, review silang, proofread, rilis v1.0 |


## Hari 1 — Senin, 30 Nov 2026 (1. Setup & kajian)

| Anggota | Aktivitas | Output |
|---|---|---|
| Ridwan | Arsipkan dokumen Keke Craft ke arsip/keke-craft | `arsip/` |
| Ridwan | Buat struktur folder 00–09 & pastikan 3 anggota jadi collaborator | `/` |
| Ridwan | Tulis README baru: tujuan, anggota, objek uji | `README.md` |
| Ridwan | Tulis aturan commit & branch untuk tim | `CONTRIBUTING.md` |
| Ridwan | Buat template issue & pull request | `.github/` |
| Ridwan | Tulis panduan kerja anggota (GitHub & QA untuk pemula) | `00-admin/PANDUAN-ANGGOTA.md` |
| Ridwan | Ringkas ISO/IEC/IEEE 29119-1:2022 – konsep umum testing | `02-standar-referensi/29119-1.md` |
| Ridwan | Ringkas level & jenis testing menurut 29119-1 | `02-standar-referensi/29119-1.md` |
| Ridwan | Profil aplikasi kainbatiktulislasem.com | `01-analisis-aplikasi/profil.md` |
| Ridwan | Peta fitur & alur pengguna (daftar→login→keranjang→checkout) | `01-analisis-aplikasi/alur.md` |
| Rayhan | Clone repo, set git config email = email akun GitHub | (lokal) |
| Rayhan | Isi profil anggota | `00-admin/anggota.md` |
| Rayhan | Mulai ringkasan ISO/IEC 25010:2023 – 9 karakteristik | `02-standar-referensi/25010.md` |
| Rayhan | Glosarium istilah black-box (EP, BVA, decision table) | `02-standar-referensi/glosarium.md` |
| Rayhan | Ringkas functional suitability & interaction capability | `02-standar-referensi/25010.md` |
| Rayhan | Ringkas security & compatibility | `02-standar-referensi/25010.md` |
| Rayhan | Cari & rangkum 1 jurnal SINTA tentang EP/BVA | `08-justifikasi-jurnal/blackbox.md` |
| Rayhan | Cari & rangkum 2 jurnal SINTA black-box lagi | `08-justifikasi-jurnal/blackbox.md` |
| Saviola | Clone repo, set git config email = email akun GitHub | (lokal) |
| Saviola | Isi profil anggota | `00-admin/anggota.md` |
| Saviola | Mulai ringkasan ISO/IEC 25040:2024 – proses evaluasi | `02-standar-referensi/25040.md` |
| Saviola | Glosarium istilah grey-box & non-fungsional | `02-standar-referensi/glosarium.md` |
| Saviola | Ringkas tahapan evaluasi 25040 | `02-standar-referensi/25040.md` |
| Saviola | Cari & rangkum 1 jurnal SINTA grey-box/usability | `08-justifikasi-jurnal/greybox.md` |
| Saviola | Kriteria narasumber wawancara (QA ≥3 tahun) | `07-wawancara/pedoman.md` |
| Saviola | Draf pertanyaan wawancara | `07-wawancara/pedoman.md` |
| Saviola | Catat kandidat narasumber & jadwal | `07-wawancara/jadwal.md` |
| Zulkifli | Clone repo, set git config email = email akun GitHub | (lokal) |
| Zulkifli | Isi profil anggota | `00-admin/anggota.md` |
| Zulkifli | Mulai ringkasan ISO/IEC/IEEE 29119-5:2024 keyword-driven | `02-standar-referensi/29119-5.md` |
| Zulkifli | Glosarium istilah automated testing | `02-standar-referensi/glosarium.md` |
| Zulkifli | Kaitan keyword-driven 29119-5 dengan Robot Framework | `02-standar-referensi/29119-5.md` |
| Zulkifli | Cari & rangkum 1 jurnal SINTA automated testing | `08-justifikasi-jurnal/automated.md` |
| Zulkifli | Inisialisasi proyek otomasi (requirements.txt) | `05-automated-testing/` |

## Hari 2 — Selasa, 1 Des 2026 (2. Test plan & desain)

| Anggota | Aktivitas | Output |
|---|---|---|
| Ridwan | Ringkas static vs dynamic testing (dasar white-box) | `02-standar-referensi/29119-1.md` |
| Ridwan | Cari & rangkum 2 jurnal SINTA tentang white-box testing | `08-justifikasi-jurnal/whitebox.md` |
| Ridwan | Catat stack teknologi (WordPress 6.8.13, tema lapax) & batasan | `01-analisis-aplikasi/stack.md` |
| Ridwan | Test plan: ruang lingkup & batasan pengujian | `03-test-plan/test-plan.md` |
| Ridwan | Test plan: pendekatan berbasis risiko | `03-test-plan/test-plan.md` |
| Ridwan | Test plan: kriteria masuk & keluar | `03-test-plan/test-plan.md` |
| Ridwan | Test plan: jadwal & pembagian peran | `03-test-plan/test-plan.md` |
| Ridwan | Test plan: lingkungan uji (browser, perangkat) | `03-test-plan/test-plan.md` |
| Ridwan | Inventaris file JS sisi klien dari DevTools | `04-manual-testing/whitebox/inventaris-js.md` |
| Ridwan | Gambar flow graph validasi form daftar | `04-manual-testing/whitebox/form-daftar.md` |
| Rayhan | Turunkan requirement registrasi & login | `01-analisis-aplikasi/requirement.md` |
| Rayhan | Turunkan requirement keranjang & checkout | `01-analisis-aplikasi/requirement.md` |
| Rayhan | Turunkan requirement pencarian & katalog | `01-analisis-aplikasi/requirement.md` |
| Rayhan | Test plan: bagian black-box | `03-test-plan/test-plan.md` |
| Rayhan | Equivalence partitioning form registrasi | `04-manual-testing/blackbox/registrasi.md` |
| Rayhan | Boundary value form registrasi (password, no. HP) | `04-manual-testing/blackbox/registrasi.md` |
| Rayhan | Test case login | `04-manual-testing/blackbox/login.md` |
| Rayhan | Decision table lupa password | `04-manual-testing/blackbox/login.md` |
| Rayhan | Test case pencarian & katalog | `04-manual-testing/blackbox/pencarian.md` |
| Rayhan | Test case keranjang | `04-manual-testing/blackbox/keranjang.md` |
| Saviola | Petakan 25040 ke alur kerja tugas ini | `02-standar-referensi/25040.md` |
| Saviola | Cari & rangkum 2 jurnal SINTA lagi | `08-justifikasi-jurnal/greybox.md` |
| Saviola | Test plan: bagian grey-box & non-fungsional | `03-test-plan/test-plan.md` |
| Saviola | Template defect report (ID, severity, langkah, bukti) | `06-defect-report/template.md` |
| Saviola | Peta request Network halaman daftar | `04-manual-testing/greybox/daftar.md` |
| Saviola | Peta request login & cookie sesi | `04-manual-testing/greybox/login.md` |
| Saviola | Test case grey-box | `04-manual-testing/greybox/test-case.md` |
| Saviola | Review PR test plan Ridwan | — |
| Zulkifli | Cari & rangkum 2 jurnal SINTA lagi | `08-justifikasi-jurnal/automated.md` |
| Zulkifli | Template tabel jurnal (judul, SINTA, tahun, metode, relevansi) | `08-justifikasi-jurnal/README.md` |
| Zulkifli | Struktur folder resources & keywords | `05-automated-testing/resources/` |
| Zulkifli | Test plan: bagian automated testing | `03-test-plan/test-plan.md` |
| Zulkifli | Keyword buka beranda & verifikasi judul | `05-automated-testing/tests/beranda.robot` |
| Zulkifli | Konfigurasi jeda antar aksi (batas etis beban server) | `05-automated-testing/resources/config.resource` |
| Zulkifli | Tes katalog & pencarian | `05-automated-testing/tests/pencarian.robot` |
| Zulkifli | Data-driven pencarian dari CSV | `05-automated-testing/data/pencarian.csv` |
| Zulkifli | Run pertama & simpan log | `05-automated-testing/hasil/` |
| Zulkifli | Review PR test plan Ridwan | — |

## Hari 3 — Rabu, 2 Des 2026 (3. Eksekusi)

| Anggota | Aktivitas | Output |
|---|---|---|
| Ridwan | Hitung cyclomatic complexity validasi form daftar | `04-manual-testing/whitebox/form-daftar.md` |
| Ridwan | Tulis basis path test case form daftar | `04-manual-testing/whitebox/form-daftar.md` |
| Ridwan | Analisis JS keranjang belanja | `04-manual-testing/whitebox/keranjang.md` |
| Ridwan | Flow graph & path keranjang | `04-manual-testing/whitebox/keranjang.md` |
| Ridwan | Eksekusi path keranjang + screenshot bukti | `04-manual-testing/whitebox/keranjang.md` |
| Ridwan | Ambil kode WordPress 6.8.13, tandai file login/registrasi/reset | `04-manual-testing/whitebox/wp-core.md` |
| Ridwan | Review kode reset password WordPress core | `04-manual-testing/whitebox/wp-core.md` |
| Ridwan | Review hashing & validasi password core | `04-manual-testing/whitebox/wp-core.md` |
| Ridwan | Ringkas temuan white-box sisi server | `04-manual-testing/whitebox/wp-core.md` |
| Ridwan | Review & merge PR test case black-box Rayhan | — |
| Rayhan | Test case checkout & cek ongkir (BVA berat, alamat) | `04-manual-testing/blackbox/checkout.md` |
| Rayhan | State transition keranjang → checkout | `04-manual-testing/blackbox/checkout.md` |
| Rayhan | Traceability matrix awal | `04-manual-testing/blackbox/traceability.md` |
| Rayhan | Eksekusi test case registrasi + screenshot | `04-manual-testing/blackbox/registrasi.md` |
| Rayhan | Eksekusi test case login | `04-manual-testing/blackbox/login.md` |
| Rayhan | Catat defect registrasi & login | `06-defect-report/defect-log.md` |
| Rayhan | Eksekusi lupa password | `04-manual-testing/blackbox/login.md` |
| Rayhan | Eksekusi pencarian | `04-manual-testing/blackbox/pencarian.md` |
| Rayhan | Eksekusi katalog & halaman produk | `04-manual-testing/blackbox/pencarian.md` |
| Rayhan | Catat defect pencarian & katalog | `06-defect-report/defect-log.md` |
| Saviola | Analisis request cek ongkir | `04-manual-testing/greybox/ongkir.md` |
| Saviola | Bandingkan validasi sisi klien vs respons server (input wajar) | `04-manual-testing/greybox/validasi.md` |
| Saviola | Lighthouse halaman beranda | `04-manual-testing/nonfungsional/lighthouse.md` |
| Saviola | Lighthouse halaman produk & daftar | `04-manual-testing/nonfungsional/lighthouse.md` |
| Saviola | Cek security header (pasif) | `04-manual-testing/nonfungsional/security.md` |
| Saviola | Cek HTTPS & mixed content | `04-manual-testing/nonfungsional/security.md` |
| Saviola | Catat versi WordPress usang sebagai temuan | `06-defect-report/defect-log.md` |
| Saviola | Uji kompatibilitas Chrome, Firefox, mobile | `04-manual-testing/nonfungsional/kompatibilitas.md` |
| Saviola | Eksekusi test case grey-box | `04-manual-testing/greybox/test-case.md` |
| Saviola | Catat defect grey-box | `06-defect-report/defect-log.md` |
| Zulkifli | Tambah .gitignore (kredensial & output) | `.gitignore` |
| Zulkifli | Tes login gagal (kredensial salah) | `05-automated-testing/tests/login.robot` |
| Zulkifli | Tes login berhasil (kredensial dari .env, tidak di-commit) | `05-automated-testing/tests/login.robot` |
| Zulkifli | Tes tambah ke keranjang | `05-automated-testing/tests/keranjang.robot` |
| Zulkifli | Tes ubah jumlah & hapus item | `05-automated-testing/tests/keranjang.robot` |
| Zulkifli | Simpan hasil run | `05-automated-testing/hasil/` |
| Zulkifli | Tes cek ongkir | `05-automated-testing/tests/checkout.robot` |
| Zulkifli | Tes checkout sampai sebelum konfirmasi akhir | `05-automated-testing/tests/checkout.robot` |
| Zulkifli | Perbaiki selector yang gagal | `05-automated-testing/resources/` |
| Zulkifli | Catat defect dari otomasi | `06-defect-report/defect-log.md` |

## Hari 4 — Kamis, 3 Des 2026 (4. Eksekusi, wawancara & analisis)

| Anggota | Aktivitas | Output |
|---|---|---|
| Ridwan | Analisis JS cek ongkir | `04-manual-testing/whitebox/ongkir.md` |
| Ridwan | Path coverage cek ongkir | `04-manual-testing/whitebox/ongkir.md` |
| Ridwan | Catat defect dari white-box | `06-defect-report/defect-log.md` |
| Ridwan | Tambah pertanyaan wawancara seputar white-box | `07-wawancara/pedoman.md` |
| Ridwan | Rekap coverage white-box semua modul | `04-manual-testing/whitebox/rekap.md` |
| Ridwan | Kesimpulan white-box | `04-manual-testing/whitebox/rekap.md` |
| Ridwan | Kerangka laporan akhir | `09-laporan-akhir/laporan.md` |
| Ridwan | Bab pendahuluan | `09-laporan-akhir/laporan.md` |
| Ridwan | Bab metodologi (29119-1 + 25040) | `09-laporan-akhir/laporan.md` |
| Ridwan | Review & merge PR otomasi Zulkifli | — |
| Rayhan | Eksekusi keranjang | `04-manual-testing/blackbox/keranjang.md` |
| Rayhan | Eksekusi cek ongkir (termasuk berat 0,5 gram) | `04-manual-testing/blackbox/checkout.md` |
| Rayhan | Catat defect ongkir | `06-defect-report/defect-log.md` |
| Rayhan | Tambah pertanyaan wawancara seputar black-box | `07-wawancara/pedoman.md` |
| Rayhan | Eksekusi checkout sampai sebelum konfirmasi akhir | `04-manual-testing/blackbox/checkout.md` |
| Rayhan | Retest defect yang ditemukan | `04-manual-testing/blackbox/` |
| Rayhan | Update traceability matrix | `04-manual-testing/blackbox/traceability.md` |
| Rayhan | Rekap hasil black-box (pass/fail per modul) | `04-manual-testing/blackbox/rekap.md` |
| Rayhan | Analisis hasil black-box | `04-manual-testing/blackbox/rekap.md` |
| Rayhan | Review PR otomasi Zulkifli | — |
| Saviola | Finalisasi pedoman wawancara (gabung pertanyaan tim) | `07-wawancara/pedoman.md` |
| Saviola | Lembar persetujuan narasumber | `07-wawancara/consent.md` |
| Saviola | Laksanakan wawancara (online/offline), simpan rekaman di luar repo | `07-wawancara/jadwal.md` |
| Saviola | Transkrip wawancara bagian 1 | `07-wawancara/transkrip.md` |
| Saviola | Transkrip wawancara bagian 2 | `07-wawancara/transkrip.md` |
| Saviola | Analisis hasil wawancara | `07-wawancara/analisis.md` |
| Saviola | Konsolidasi semua defect dari tim | `06-defect-report/defect-log.md` |
| Saviola | Tentukan severity & priority | `06-defect-report/defect-log.md` |
| Saviola | Statistik defect per modul | `06-defect-report/ringkasan.md` |
| Saviola | Review PR black-box Rayhan | — |
| Zulkifli | Screenshot otomatis saat gagal | `05-automated-testing/resources/` |
| Zulkifli | Panduan menjalankan tes otomatis | `05-automated-testing/README.md` |
| Zulkifli | Tambah pertanyaan wawancara seputar otomasi | `07-wawancara/pedoman.md` |
| Zulkifli | GitHub Actions workflow (manual trigger saja, tidak terjadwal) | `.github/workflows/` |
| Zulkifli | Run via GitHub Actions & simpan laporan | `05-automated-testing/hasil/` |
| Zulkifli | Update panduan sesuai CI | `05-automated-testing/README.md` |
| Zulkifli | Rekap hasil otomasi (pass/fail) | `05-automated-testing/rekap.md` |
| Zulkifli | Gabungkan tabel jurnal seluruh anggota | `08-justifikasi-jurnal/README.md` |
| Zulkifli | Justifikasi pemilihan metode dari jurnal | `08-justifikasi-jurnal/justifikasi.md` |

## Hari 5 — Jumat, 4 Des 2026 (5. Laporan akhir)

| Anggota | Aktivitas | Output |
|---|---|---|
| Ridwan | Integrasi hasil black/white/grey-box ke laporan | `09-laporan-akhir/laporan.md` |
| Ridwan | Pemetaan temuan ke karakteristik ISO 25010 | `09-laporan-akhir/laporan.md` |
| Ridwan | Bab white-box di laporan | `09-laporan-akhir/laporan.md` |
| Ridwan | Review PR laporan Saviola | — |
| Ridwan | Kesimpulan & rekomendasi | `09-laporan-akhir/laporan.md` |
| Ridwan | Update README: navigasi semua folder | `README.md` |
| Ridwan | Review laporan anggota lain | — |
| Ridwan | Proofread final laporan | `09-laporan-akhir/laporan.md` |
| Ridwan | Ekspor laporan ke PDF & tautkan di README | `09-laporan-akhir/` |
| Ridwan | Tulis CHANGELOG lalu buat release v1.0 di GitHub | `CHANGELOG.md` |
| Rayhan | Bab hasil black-box di laporan | `09-laporan-akhir/laporan.md` |
| Rayhan | Tabel defect black-box di laporan | `09-laporan-akhir/laporan.md` |
| Rayhan | Revisi dari review | `04-manual-testing/blackbox/` |
| Rayhan | Pembahasan black-box vs ISO 25010 | `09-laporan-akhir/laporan.md` |
| Rayhan | Review laporan anggota lain | — |
| Rayhan | Perbaiki typo & format bagian black-box | `09-laporan-akhir/laporan.md` |
| Rayhan | Rekomendasi perbaikan dari sisi black-box | `09-laporan-akhir/laporan.md` |
| Rayhan | Proofread bagian sendiri | `09-laporan-akhir/laporan.md` |
| Rayhan | Refleksi individu | `00-admin/refleksi.md` |
| Rayhan | Cek ulang semua link bukti black-box | `04-manual-testing/blackbox/` |
| Saviola | Bab grey-box & non-fungsional di laporan | `09-laporan-akhir/laporan.md` |
| Saviola | Bab hasil wawancara di laporan | `09-laporan-akhir/laporan.md` |
| Saviola | Review PR laporan Ridwan | — |
| Saviola | Ringkasan skor Lighthouse ke laporan | `09-laporan-akhir/laporan.md` |
| Saviola | Lampiran laporan (defect log, screenshot) | `09-laporan-akhir/lampiran.md` |
| Saviola | Revisi dari review | `09-laporan-akhir/laporan.md` |
| Saviola | Rekomendasi perbaikan dari sisi grey-box & keamanan pasif | `09-laporan-akhir/laporan.md` |
| Saviola | Proofread bagian sendiri | `09-laporan-akhir/laporan.md` |
| Saviola | Refleksi individu | `00-admin/refleksi.md` |
| Saviola | Cek ulang konsistensi ID defect di semua dokumen | `06-defect-report/` |
| Zulkifli | Bab automated testing di laporan | `09-laporan-akhir/laporan.md` |
| Zulkifli | Bab justifikasi metode (poin 6) | `09-laporan-akhir/laporan.md` |
| Zulkifli | Review PR laporan Rayhan | — |
| Zulkifli | Lampirkan laporan HTML Robot Framework ke laporan | `09-laporan-akhir/lampiran.md` |
| Zulkifli | Perbandingan manual vs otomatis | `09-laporan-akhir/laporan.md` |
| Zulkifli | Revisi dari review | `09-laporan-akhir/laporan.md` |
| Zulkifli | Rekomendasi pengembangan otomasi lanjutan | `09-laporan-akhir/laporan.md` |
| Zulkifli | Proofread bagian sendiri | `09-laporan-akhir/laporan.md` |
| Zulkifli | Refleksi individu | `00-admin/refleksi.md` |
| Zulkifli | Run akhir seluruh tes otomatis & simpan laporan | `05-automated-testing/hasil/` |
