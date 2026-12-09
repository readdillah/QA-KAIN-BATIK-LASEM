# ISO/IEC 25010:2023 — Perspektif Rayhan

- **Kontributor:** Rayhan Numa Shaquille Then
- **Tanggal:** 9 Desember 2026
- **Status:** Draft referensi untuk pengujian
- **Objek:** https://kainbatiktulislasem.com/

## Tujuan

Dokumen ini memetakan karakteristik kualitas produk yang relevan untuk pengujian black-box pada website Kain Batik Tulis Lasem. Penilaian dilakukan dari perilaku yang terlihat oleh pengguna, bukan dari implementasi internal aplikasi.

## Karakteristik yang diprioritaskan

| Karakteristik | Fokus observasi pengguna | Bukti yang perlu dikumpulkan |
|---|---|---|
| Functional suitability | Katalog, detail produk, pencarian, keranjang, checkout | Langkah uji, hasil aktual, screenshot |
| Usability | Kejelasan navigasi, label tombol, pesan validasi | Catatan observasi dan screenshot |
| Performance efficiency | Waktu respons halaman dan interaksi utama | Waktu pengukuran, kondisi jaringan |
| Compatibility | Tampilan dan fungsi pada browser/perangkat berbeda | Browser, viewport, hasil perbandingan |
| Reliability | Konsistensi alur saat input valid/tidak valid | Repetisi pengujian dan hasil |
| Security | Perilaku akses login dan validasi input secara aman | Observasi terbatas; tanpa eksploitasi |

## Batasan

ISO/IEC 25010:2023 dipakai sebagai kerangka kualitas, bukan pengganti test case. Hasil Pass/Fail hanya boleh diisi setelah langkah benar-benar dijalankan dan memiliki bukti. Pengujian tidak mencakup akses administratif, kode sumber server, database, atau eksploitasi keamanan.

## Keterkaitan dengan black-box

Prioritas Rayhan adalah functional suitability dan usability. Karakteristik lain digunakan sebagai konteks tambahan ketika dapat diamati secara sah dari antarmuka publik. Setiap temuan harus mencatat lingkungan uji, data uji, hasil yang diharapkan, hasil aktual, dan status.
