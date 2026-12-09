# Grey-box Testing — Scope dan Desain Uji

- **Kontributor:** Saviola Dwi Saputra
- **Tanggal:** 9 Desember 2026
- **Status:** Rencana pengujian; hasil aktual belum diisi
- **Objek:** https://kainbatiktulislasem.com/

## Tujuan

Grey-box testing memadukan sudut pandang pengguna dengan pengetahuan terbatas tentang struktur dan alur aplikasi. Pada proyek ini, pengetahuan tersebut berasal dari peta fitur, URL publik, perilaku form, dan informasi teknis yang dapat diamati secara wajar; bukan dari akses admin atau database.

## Area yang diperiksa

| Area | Informasi yang diamati | Bukti |
|---|---|---|
| Navigasi dan URL | Konsistensi perpindahan halaman dan tautan | URL awal/akhir dan screenshot |
| Form dan validasi | Field wajib, format input, pesan kesalahan | Data uji aman dan hasil aktual |
| Keranjang | Perubahan jumlah, subtotal, persistensi sesi | Screenshot sebelum/sesudah |
| Checkout | Urutan langkah dan ringkasan transaksi | Catatan alur tanpa transaksi nyata |
| Respons aplikasi | Kode status dan waktu respons yang terlihat | DevTools Network, tanpa memodifikasi server |

## Teknik

1. Susun hipotesis berdasarkan alur publik.
2. Jalankan input valid, kosong, batas, dan format tidak valid.
3. Bandingkan respons UI dengan URL, request, atau status yang terlihat.
4. Catat lingkungan, langkah, expected result, actual result, dan bukti.

## Batasan etis

Tidak melakukan brute force, bypass otorisasi, manipulasi database, pengujian destruktif, atau pengujian pada data pelanggan. Temuan yang belum dieksekusi diberi status `Not Run`, bukan Pass atau Fail.
