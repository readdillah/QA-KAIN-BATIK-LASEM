# Hasil Black-box — Observasi Pasif (tanpa kirim form)

Penyusun: Ridwan Abdillah (membantu mengisi dari pengamatan nyata) · Waktu uji: Sabtu 12 Des 2026, sekitar 15.50–16.10 WIB
Lingkungan: Google Chrome (desktop), permintaan GET ke halaman publik, jeda ±1,2 detik antar-permintaan, tanpa login.
Aturan: status hanya diisi bila ada bukti pengamatan. Pengujian yang perlu mengirim form, membuat akun, melewati CAPTCHA, atau membuat pesanan berstatus **Not Run** dan menunggu eksekusi manual oleh anggota.

| ID | Skenario | Hasil aktual | Status |
|---|---|---|---|
| BB-001 | Membuka katalog | `/katalog` HTTP 200; memuat 42 produk dengan tombol beli (data hidden form: id, nama, berat, harga) | Pass (observasi HTML; tampilan visual belum di-screenshot) |
| BB-002 | Pencarian valid | `/?s=batik` HTTP 200, judul "Hasil Penelusuran", 19 tautan produk | Pass (observasi HTML) |
| BB-002b | Pencarian tidak ditemukan | `/?s=zzzqqq` HTTP 200, pesan "Tidak ada hasil untuk penelusuran kata kunci zzzqqq" | Pass |
| BB-003 | Detail produk | Produk 1w-007 dan 1w-008: judul, harga Rp 180.000, kode, stok, kategori, deskripsi (ukuran 105x235 cm, katun prima) tampil. Produk berkode `3W0xx` (mis. 3W005, 3W019) menampilkan "Berat 0.5 gram" dan tanpa baris Stok; produk `...-dua-warna-2w-0xx` menampilkan "Berat 500 gram" | Partial — lihat DEF-004 |
| BB-004 | Tambah ke keranjang | Produk 1w-007 (stok 1): klik Add to Cart memunculkan popup "Berhasil ditambahkan ke keranjang belanja", tetapi `/cart` menampilkan "Oops, keranjang belanja Anda kosong!", Qty 0, Grand Total Rp 0. Terulang 2 kali (juga lewat tombol Checkout pada popup). Cookie PHPSESSID ada. Bukti: `../bukti/BB-004-*.jpg` | Fail? — perlu direproduksi di browser biasa oleh anggota (diuji lewat Chrome yang dikendalikan otomatis); lihat DEF-010 |
| BB-005 | Ubah jumlah keranjang | Terhalang karena keranjang tampil kosong (BB-004) | Blocked |
| BB-006 | Hapus item keranjang | Terhalang karena keranjang tampil kosong (BB-004) | Blocked |
| BB-007 | Registrasi data valid | Form ada (`/daftar`): nama depan/belakang, HP, email, password + konfirmasi, captcha, terms. Pengiriman tidak dilakukan: membuat akun di situs UMKM milik pihak lain dan terhalang CAPTCHA | Not Run / Blocked |
| BB-008 | Login tidak valid | Form ada (`/login`: email, password, remember). Tidak dikirim | Not Run |
| BB-009 | Validasi form kosong | Form login dikirim kosong: muncul pesan "Silahkan masukkan alamat email" dan "Silahkan masukkan password", kolom password disorot merah, tanpa berpindah halaman. Bukti: `../bukti/BB-009-login-form-kosong.jpg` (hanya form login; registrasi dan checkout tidak dicoba) | Pass |
| BB-010 | Checkout | Form checkout di `/cart` memuat alamat, kurir, email, captcha. Tidak dijalankan | Not Run |
| BB-011 | Halaman 404 | `/halaman-tidak-ada-xyz` HTTP 404 dengan judul "Error 404 - Page not found" | Pass |
| BB-012 | Halaman statis | `/cek-biaya-kirim`, `/cek-resi`, `/konfirmasi`, `/login`, `/daftar`, `/cart`, `/my-account` semuanya HTTP 200 | Pass |

| BB-013 | Jumlah melebihi stok | Produk 1w-007 berstok "Tersedia (1)": tombol + mengubah jumlah menjadi 2 tanpa pembatasan, lalu Add to Cart berhasil. Bukti: `../bukti/BB-013-*` | Fail (UI tidak membatasi) — lihat DEF-011 |
| BB-014 | Produk stok habis | 1w-008: stok "Habis", tampil "OUT OF STOCK" dan pesan "Maaf, produk ini tidak tersedia.", tanpa tombol beli. Bukti: `../bukti/BB-014-*` | Pass |

Ringkasan: 7 Pass, 1 Partial, 2 Fail (BB-004 masih perlu reproduksi), 2 Blocked, 3 Not Run dari 15 skenario (BB-001–BB-014 plus BB-002b). Catatan: BB-004 diuji dengan Chrome yang dikendalikan otomatis; hasil final harus dikonfirmasi tester manusia. Test case Not Run harus dieksekusi manual (Rayhan) dengan screenshot, sesuai `test-cases-rayhan.md`.
