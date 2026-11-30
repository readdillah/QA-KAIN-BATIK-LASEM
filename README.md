# QA Kain Batik Tulis Lasem — Analisis dan Pengujian Website

Dokumentasi tugas kelompok mata kuliah **Testing & QA Perangkat Lunak**: pengujian manual (black-box, white-box, grey-box) dan otomatis terhadap website UMKM **Kain Batik Tulis Lasem**, mengacu pada standar ISO/IEC/IEEE terbitan 2022–2026.

> **Anggota baru/belum terbiasa GitHub & QA?** Mulai dari [Panduan Kerja Anggota](00-admin/PANDUAN-ANGGOTA.md), lalu lihat [jadwal hari ini](00-admin/jadwal.md).

## Status proyek

- [x] Objek uji ditetapkan: https://kainbatiktulislasem.com/
- [x] Dokumen objek sebelumnya (Keke Craft) dipindah ke [`arsip/`](arsip/)
- [ ] Ringkasan standar dan jurnal SINTA 1–3
- [ ] Test plan
- [ ] Desain dan eksekusi test case manual (black-box, white-box, grey-box)
- [ ] Automated testing
- [ ] Defect report
- [ ] Wawancara QA profesional (pengalaman ≥ 3 tahun)
- [ ] Laporan akhir

## Objek uji

| Item | Keterangan |
|---|---|
| Nama | Kain Batik Tulis Lasem (UMKM batik tulis, Rembang, Jawa Tengah) |
| URL | https://kainbatiktulislasem.com/ |
| Jenis | Toko online milik UMKM — katalog, member, keranjang, checkout, konfirmasi pembayaran manual |
| Fitur yang diuji | Registrasi member, login & lupa password, katalog & pencarian, keranjang, cek ongkir, checkout |
| Platform (teramati) | WordPress 6.8.13 dengan tema e-commerce komersial |
| Alasan pemilihan | Website live milik pihak lain, skala UMKM, dapat diinteraksikan langsung (daftar, login, transaksi) |

## Anggota Kelompok 8

| No | Nama | NIM | Peran |
|:-:|---|---|---|
| 1 | Ridwan Abdillah | 231011400151 | Ketua · test plan · white-box · integrasi laporan |
| 2 | Rayhan Numa Shaquille Then | 231011400156 | Black-box manual |
| 3 | Saviola Dwi Saputra | 231011400200 | Grey-box · non-fungsional · defect log · wawancara |
| 4 | Zulkifli | 231011401781 | Automated testing · koordinasi jurnal |

| Keterangan | Informasi |
|---|---|
| Kelas / Ruang | V.714 |
| Program Studi | Teknik Informatika, Fakultas Ilmu Komputer |
| Perguruan Tinggi | Universitas Pamulang |
| Dosen Pengampu | Asep Erlan Maulana, S.Kom., M.Kom. |

## Standar acuan (2022–2026)

| Standar | Peran |
|---|---|
| ISO/IEC/IEEE 29119-1:2022 | Konsep umum, level dan jenis pengujian |
| ISO/IEC 25010:2023 | Model kualitas produk sebagai dasar karakteristik yang diuji |
| ISO/IEC 25040:2024 | Kerangka proses evaluasi kualitas |
| ISO/IEC/IEEE 29119-5:2024 | Keyword-driven testing sebagai dasar pengujian otomatis |

## Struktur repositori

| Folder | Isi |
|---|---|
| [`00-admin/`](00-admin/) | Anggota, [jadwal kerja](00-admin/jadwal.md), [panduan anggota](00-admin/PANDUAN-ANGGOTA.md), notulen, refleksi |
| [`01-analisis-aplikasi/`](01-analisis-aplikasi/) | Profil objek, alur pengguna, stack, requirement |
| [`02-standar-referensi/`](02-standar-referensi/) | Ringkasan standar ISO/IEC/IEEE |
| [`03-test-plan/`](03-test-plan/) | Rencana pengujian |
| [`04-manual-testing/`](04-manual-testing/) | Black-box, white-box, grey-box, non-fungsional |
| [`05-automated-testing/`](05-automated-testing/) | Skrip dan hasil pengujian otomatis |
| [`06-defect-report/`](06-defect-report/) | Log dan ringkasan defect |
| [`07-wawancara/`](07-wawancara/) | Pedoman, transkrip, dan analisis wawancara |
| [`08-justifikasi-jurnal/`](08-justifikasi-jurnal/) | Jurnal SINTA 1–3 dan alasan pemilihan metode |
| [`09-laporan-akhir/`](09-laporan-akhir/) | Laporan akhir dan lampiran |
| [`arsip/`](arsip/) | Dokumen objek uji sebelumnya |

## Batasan pengujian

Website ini adalah sistem produksi milik UMKM. Pengujian dibatasi pada aktivitas yang wajar dilakukan pengunjung:

- Satu akun uji per penguji; data dummy, bukan data pribadi pihak lain.
- Checkout dijalankan sampai **sebelum** konfirmasi akhir; tidak membuat pesanan palsu berulang.
- Tidak ada uji beban, scan keamanan aktif, maupun upaya melewati captcha.
- Pengujian otomatis memakai jeda antar aksi dan dijalankan manual, tidak terjadwal.

## Kontribusi

Aturan commit, branch, dan pull request ada di [`CONTRIBUTING.md`](CONTRIBUTING.md). Cara mengerjakan lewat browser tanpa install Git ada di [Panduan Kerja Anggota](00-admin/PANDUAN-ANGGOTA.md#3-cara-kerja-di-github-lewat-browser).
