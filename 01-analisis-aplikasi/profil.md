# Profil Objek Uji — Kain Batik Tulis Lasem

Penyusun: Ridwan · Observasi: 30 November 2026

## Identitas
| Item | Keterangan |
|---|---|
| Nama | Kain Batik Tulis Lasem |
| URL | https://kainbatiktulislasem.com/ |
| Pemilik | UMKM batik tulis; alamat email bernama "lasemrembang", sedangkan lokasi yang tertera di situs: Meruya, Jakarta |
| Jam operasional (tertera di situs) | 08.00–21.00, hari besar tutup |
| Produk | Kain batik tulis kategori Satu Warna, Dua Warna, Tiga Warna, Pagi Sore |
| Harga | Produk yang tampil di beranda berharga Rp180.000; harga produk lain dicek ulang di katalog saat eksekusi |
| Kontak | Email dan WhatsApp/telepon customer service (tertera di situs) |

## Kesesuaian dengan kriteria tugas
| Kriteria dosen | Bukti |
|---|---|
| Web live milik orang lain | Situs aktif, dimiliki dan dikelola UMKM, bukan milik anggota kelompok |
| Bisnis menengah ke bawah | Satu toko, katalog terbatas, dilayani satu CS via WhatsApp |
| Aspek pengunjung | Tidak ada penghitung publik; diperkirakan kecil sesuai skala UMKM *(dilengkapi estimasi bila tersedia)* |
| Dibuat komunitas/perusahaan | WordPress (open source, dikembangkan komunitas) dengan tema e-commerce komersial |
| Dapat daftar, login, transaksi | Form daftar member, login, keranjang, checkout, konfirmasi pembayaran |

## Fitur yang diuji
Registrasi member · Login & lupa password · Katalog & pencarian · Keranjang · Cek biaya kirim · Checkout · Cek resi · Konfirmasi pembayaran

## Teknologi yang teramati
- WordPress versi 6.8.13 (tag generator pada feed situs, dicek 30 Nov 2026).
- Tema e-commerce komersial (folder tema `lapax-dev`); kode tema tidak tersedia publik.
- Registrasi memakai captcha.

## Temuan awal (akan diverifikasi dan diuji formal)
| No | Temuan | Status verifikasi |
|---|---|---|
| 1 | Halaman `/my-account` memuat teks `[woocommerce_my_account]` pada konten halaman | Terbaca pada konten halaman; tampilan sebenarnya di browser dikonfirmasi saat eksekusi |
| 2 | Sisa konten template: kategori "Gadgets", "Travel", "Business", "Health & Fitness"; tautan marketplace berisi `toko-anda`; tautan sosial media generik | Terkonfirmasi di beranda 30 Nov 2026 |
| 3 | Berat produk tertulis 0,5 gram untuk kain berukuran besar | Observasi awal; diverifikasi ulang saat eksekusi |
| 4 | Sebagian produk berharga tidak menampilkan tombol beli | Observasi awal; diverifikasi ulang saat eksekusi |
