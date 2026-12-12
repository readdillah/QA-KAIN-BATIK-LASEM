# Defect Log — Kain Batik Tulis Lasem

Format mengikuti `defect-report-template-saviola.md`. Semua entri berasal dari pengamatan pasif 12 Des 2026 (Chrome desktop, tanpa login). Kolom **Verifikasi** menandai apa yang masih perlu dikonfirmasi secara visual/ulang sebelum masuk laporan akhir.

| ID | Judul | Fitur/URL | Expected | Actual | Severity | Prioritas | Verifikasi |
|---|---|---|---|---|---|---|---|
| DEF-001 | Sisa konten template di beranda dan kategori | `/`, `/category/gadgets`, `/travel`, `/business`, `/health-fitness` | Hanya konten toko batik | Tautan berisi `toko-anda` (2 kemunculan di teks beranda); tautan kategori Gadgets/Travel/Business/Health & Fitness masih ada; hanya Gadgets yang dibuka (HTTP 200, judul "Kategori Gadgets") | Low | P3 | Konfirmasi screenshot |
| DEF-002 | Teks shortcode mentah di halaman akun | `/my-account` | Halaman akun tampil/diarahkan ke login | HTML halaman memuat teks `[woocommerce_my_account]` | Medium | P2 | Cek tampilan nyata di browser |
| DEF-003 | Versi PHP usang terbuka lewat header | Semua halaman | Header tidak mengungkap versi runtime; versi PHP didukung | `x-powered-by: PHP/7.4.33` terlihat | Medium | P2 | Fakta: PHP 7.4 sudah tidak didukung resmi sejak akhir 2022 [confidence tinggi, perlu dikutip dari php.net saat laporan] |
| DEF-004 | Berat produk tidak konsisten (0.5 gram vs 500 gram) | Halaman produk `3W0xx` vs `1w-/2w-` | Berat kain sebanding dan satuan konsisten | Produk berkode 3W0xx menampilkan "Berat 0.5 gram" dan tanpa baris Stok, produk lain "Berat 500 gram"; field `my-item-berat` di katalog bernilai 500 atau 5. Berat salah dapat membuat ongkir keliru | Medium | P2 | Terbaca dari halaman; ongkir belum diuji |
| DEF-005 | Zoom dinonaktifkan | Semua halaman | Pengguna dapat memperbesar | `user-scalable=no` pada meta viewport | Low | P3 | Selesai (terbaca dari HTML) |
| DEF-006 | Gambar tanpa teks alternatif | `/`, halaman produk | Gambar bermakna punya `alt` | 14/14 gambar beranda dan 21/21 gambar produk 3W005 tanpa `alt` | Low | P3 | Selesai (terbaca dari DOM) |
| DEF-007 | Atribut bahasa dokumen salah | Semua halaman | `lang="id"` | `lang="en"` | Low | P3 | Selesai |
| DEF-008 | Header keamanan dasar tidak ada | Beranda | HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy | Tidak terlihat pada respons; CSP hanya `upgrade-insecure-requests` | Low | P2 | Ulangi dengan satu sumber kedua (DevTools Network) |
| DEF-009 | Respons katalog lambat pada satu sampel | `/katalog` | Waktu respons setara halaman lain (133–385 ms) | 2.253 ms | Low | P3 | Sampel tunggal, ukur ulang minimal 5 kali |
| DEF-010 | Keranjang tampil kosong setelah "berhasil ditambahkan" | Produk 1w-007 → `/cart` | Item muncul di keranjang | Popup sukses, tetapi `/cart` kosong (Qty 0, Rp 0), 2 kali; PHPSESSID aktif | High (bila terbukti) | P1 | **Belum pasti**: diuji lewat Chrome otomatis; reproduksi di browser biasa |
| DEF-011 | Jumlah melebihi stok tidak dibatasi di UI | Produk 1w-007 (stok 1) | Jumlah maksimum = stok | Tombol + menaikkan ke 2 dan Add to Cart sukses | Medium | P2 | Validasi server belum diuji; jcart.js hanya memeriksa nilai qty kosong/tidak (baris 141) |
| DEF-012 | Ejaan pesan validasi | `/login` | Kata baku "silakan" | Pesan memakai "Silahkan masukkan ..." | Low | P3 | Selesai (dilihat langsung; bukti `../04-manual-testing/bukti/BB-009-login-form-kosong.jpg`) |

Catatan: versi WordPress tercatat 6.8.13 (profil, 30 Nov). Apakah versi itu usang belum diverifikasi; cek halaman rilis WordPress sebelum dimasukkan sebagai defect.
