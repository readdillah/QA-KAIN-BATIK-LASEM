# TEST PLAN — KAIN BATIK TULIS LASEM

**Tanggal:** 5 Desember 2026  
**Objek:** https://kainbatiktulislasem.com/  
**Kelompok:** 8 — Teknik Informatika UNPAM

## 1. Tujuan Pengujian

Memastikan fitur utama website berjalan sesuai kebutuhan pengguna, menemukan kesalahan (defect), serta mengevaluasi kualitas website dari sisi fungsionalitas, performa, keamanan pasif, dan kemudahan penggunaan.

## 2. Ruang Lingkup

Pengujian mencakup:
1. Halaman utama dan navigasi.
2. Katalog dan pencarian produk.
3. Detail produk.
4. Registrasi member.
5. Login dan lupa password.
6. Keranjang belanja.
7. Pengecekan ongkos kirim.
8. Checkout.
9. Informasi kontak dan konfirmasi pembayaran.

## 3. Metode Pengujian

| Metode | Teknik |
|---|---|
| Black-box | Equivalence Partitioning, Boundary Value Analysis, Error Guessing |
| White-box | Pemeriksaan struktur JavaScript yang tersedia |
| Grey-box | Pemeriksaan request, response, cookie dan sesi melalui browser |
| Automation | Playwright |
| Non-fungsional | Lighthouse, responsivitas dan kompatibilitas browser |

Catatan: Kode backend tidak tersedia untuk pemeriksaan white-box penuh. Keterbatasan ini harus dicatat dalam laporan.

## 4. Prioritas Pengujian

- P1: Registrasi, login, keranjang dan checkout.
- P2: Katalog, pencarian dan detail produk.
- P3: Navigasi, tampilan dan informasi website.

## 5. Lingkungan Pengujian

- Website: kainbatiktulislasem.com
- Browser utama: Google Chrome.
- Browser pembanding: Mozilla Firefox.
- Perangkat: Laptop dan simulasi smartphone.
- Automation: Node.js dan Playwright.
- Data: Akun dan identitas dummy.

## 6. Kriteria Pengujian

**Pass:** Hasil sesuai harapan.

**Fail:** Hasil tidak sesuai harapan.

**Blocked:** Pengujian terhalang kendala.

**Not Run:** Belum dilakukan pengujian.

## 7. Batasan

- Tidak menggunakan akun pelanggan lain.
- Tidak melakukan transaksi pembayaran nyata.
- Tidak melakukan spam atau pengujian beban.
- Tidak melewati CAPTCHA.
- Checkout berhenti sebelum konfirmasi akhir.
- Menggunakan data dummy.

## 8. Pembagian Tugas

| Nama | Tanggung Jawab |
|---|---|
| Ridwan Abdillah | Test plan dan white-box |
| Rayhan Numa Shaquille Then | Black-box testing |
| Saviola Dwi Saputra | Grey-box dan defect report |
| Zulkifli | Automated testing |

## 9. Tahapan Pelaksanaan

1. Observasi website.
2. Penyusunan test case.
3. Pengujian manual.
4. Pengujian grey-box.
5. Pengujian otomatis.
6. Pencatatan defect.
7. Wawancara QA profesional.
8. Penyusunan laporan akhir.

**Status:** Draf Test Plan. Hasil pengujian belum dinyatakan selesai sebelum eksekusi dilakukan.
