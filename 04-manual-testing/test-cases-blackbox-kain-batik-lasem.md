# Black-box Test Cases — Kain Batik Tulis Lasem

**Objek:** https://kainbatiktulislasem.com/  
**Penyusun/Penguji utama:** Rayhan Numa Shaquille Then  
**Tanggal desain:** 5 Desember 2026  
**Metode:** Black-box testing  
**Status awal:** Seluruh test case NOT RUN — hasil aktual wajib diisi setelah eksekusi.

## Petunjuk eksekusi

1. Jalankan skenario melalui browser dengan penggunaan normal.
2. Catat browser, perangkat, tanggal, dan jam pengujian.
3. Isi kolom hasil aktual sesuai yang benar-benar terlihat.
4. Beri status PASS, FAIL, BLOCKED, atau NOT RUN.
5. Simpan screenshot sebagai bukti dengan nama sesuai ID, misalnya `REG-001.png`.
6. Untuk checkout, berhenti sebelum konfirmasi akhir atau pembayaran. Jangan membuat transaksi nyata.
7. Jangan memakai akun atau data pribadi orang lain. Gunakan data uji yang dikuasai tim.

**Arti status:** PASS = sesuai harapan; FAIL = tidak sesuai; BLOCKED = tidak dapat diuji karena kendala; NOT RUN = belum dijalankan.

## A. Registrasi Member

| ID | Skenario / data uji | Langkah ringkas | Hasil yang diharapkan | Hasil aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| REG-001 | Membuka halaman daftar | Buka menu/URL daftar yang tersedia | Form registrasi tampil dan dapat digunakan | Belum diuji | NOT RUN | — |
| REG-002 | Form kosong | Buka form, kosongkan seluruh field, tekan tombol daftar | Sistem menolak input wajib yang kosong dan memberi petunjuk validasi | Belum diuji | NOT RUN | — |
| REG-003 | Format email tidak valid | Masukkan email dengan format salah pada akun uji, lalu kirim | Sistem menolak format email yang tidak valid | Belum diuji | NOT RUN | — |
| REG-004 | Email valid dan data lengkap | Isi data dummy yang dikuasai penguji dan selesaikan captcha secara normal jika diminta | Sistem memberi respons yang jelas; akun hanya dinyatakan berhasil jika ada konfirmasi nyata | Belum diuji | NOT RUN | — |

## B. Login dan Lupa Password

| ID | Skenario / data uji | Langkah ringkas | Hasil yang diharapkan | Hasil aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| LOG-001 | Membuka halaman login | Buka menu login/member area | Form login tampil | Belum diuji | NOT RUN | — |
| LOG-002 | Login dengan field kosong | Biarkan email dan kata sandi kosong, lalu tekan login | Sistem menolak dan menampilkan validasi | Belum diuji | NOT RUN | — |
| LOG-003 | Login dengan kredensial salah | Gunakan akun uji milik penguji dengan kata sandi yang sengaja salah | Login ditolak dan pesan kesalahan tidak membocorkan informasi sensitif | Belum diuji | NOT RUN | — |
| LOG-004 | Membuka lupa password | Klik tautan lupa password | Form pemulihan akun tampil atau sistem memberi instruksi yang jelas | Belum diuji | NOT RUN | — |

## C. Katalog, Pencarian, dan Detail Produk

| ID | Skenario / data uji | Langkah ringkas | Hasil yang diharapkan | Hasil aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| CARI-001 | Membuka katalog | Buka menu katalog/produk | Daftar produk tampil atau ada informasi jika katalog tidak tersedia | Belum diuji | NOT RUN | — |
| CARI-002 | Pencarian kata kunci yang ada | Cari nama/kategori produk yang benar-benar terlihat di situs | Hasil yang relevan ditampilkan | Belum diuji | NOT RUN | — |
| CARI-003 | Pencarian kata kunci tidak ditemukan | Cari kata acak yang tidak terkait produk | Sistem menampilkan kondisi tidak ada hasil secara jelas, bukan error tak tertangani | Belum diuji | NOT RUN | — |
| CARI-004 | Membuka detail produk | Klik salah satu produk dari katalog | Halaman detail sesuai produk terbuka | Belum diuji | NOT RUN | — |
| CARI-005 | Memeriksa informasi produk | Periksa nama, foto, deskripsi, harga/label harga, berat, dan tombol beli/kontak | Informasi yang ditampilkan jelas dan konsisten; catat bagian yang hilang/tidak konsisten sebagai temuan | Belum diuji | NOT RUN | — |

## D. Keranjang Belanja

| ID | Skenario / data uji | Langkah ringkas | Hasil yang diharapkan | Hasil aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| KRJ-001 | Menambah produk yang dapat dibeli | Pada produk yang menampilkan harga dan tombol beli, tekan tambah ke keranjang | Produk masuk ke keranjang dan jumlah/indikator diperbarui | Belum diuji | NOT RUN | — |
| KRJ-002 | Membuka keranjang | Buka halaman keranjang setelah produk ditambahkan | Item dan rincian yang dipilih tampil | Belum diuji | NOT RUN | — |
| KRJ-003 | Mengubah kuantitas | Ubah jumlah item jika kontrol tersedia | Subtotal dan total diperbarui dengan benar | Belum diuji | NOT RUN | — |
| KRJ-004 | Menghapus item | Hapus item dari keranjang jika tersedia | Item hilang dan total diperbarui | Belum diuji | NOT RUN | — |

## E. Ongkos Kirim dan Checkout

| ID | Skenario / data uji | Langkah ringkas | Hasil yang diharapkan | Hasil aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| ONG-001 | Membuka fitur cek ongkir | Buka fitur cek biaya kirim atau bagian ongkir saat checkout | Form/komponen ongkir dapat diakses jika fitur tersedia | Belum diuji | NOT RUN | — |
| ONG-002 | Data alamat belum lengkap | Pada form ongkir/checkout, kosongkan field wajib lalu coba lanjut | Sistem meminta data wajib yang belum diisi | Belum diuji | NOT RUN | — |
| ONG-003 | Memasukkan alamat uji | Gunakan alamat dummy yang jelas merupakan data pengujian | Sistem menampilkan opsi/biaya kirim atau pesan kendala yang dapat dipahami | Belum diuji | NOT RUN | — |
| CO-001 | Membuka checkout dari keranjang | Lanjut dari keranjang ke checkout | Halaman checkout terbuka dan menampilkan ringkasan belanja | Belum diuji | NOT RUN | — |
| CO-002 | Memeriksa validasi checkout | Periksa field wajib; coba lanjut dengan field wajib kosong | Sistem memberi validasi dan tidak melanjutkan dengan data wajib kosong | Belum diuji | NOT RUN | — |
| CO-003 | Memeriksa ringkasan biaya | Periksa subtotal, ongkir, dan total yang ditampilkan | Perhitungan yang ditampilkan konsisten dengan item dan ongkir | Belum diuji | NOT RUN | — |
| CO-004 | Batas aman alur checkout | Amati langkah akhir tanpa menekan tombol yang membuat pesanan/pembayaran nyata | Penguji dapat mendokumentasikan informasi sebelum konfirmasi akhir; tidak ada transaksi nyata dibuat | Belum diuji | NOT RUN | — |

## F. Catatan Eksekusi

| ID | Tanggal & jam | Browser/perangkat | Hasil aktual / catatan | Status | Nama file bukti |
|---|---|---|---|---|---|
| — | Belum diisi | Belum diisi | Belum dieksekusi | NOT RUN | — |

## G. Temuan awal dari dokumen analisis yang perlu diverifikasi

Dokumen profil objek mencatat beberapa observasi awal pada 30 November 2026. Catatan berikut **belum dianggap defect terkonfirmasi** sampai diuji ulang:

1. Halaman `/my-account` diduga menampilkan teks `[woocommerce_my_account]` pada konten halaman.
2. Beranda memuat sisa konten template seperti kategori “Gadgets”, “Travel”, “Business”, “Health & Fitness”, tautan marketplace `toko-anda`, dan tautan sosial generik.
3. Berat produk tercatat 0,5 gram untuk kain berukuran besar.
4. Sebagian produk yang diamati tidak menampilkan tombol beli.

Jika temuan terlihat kembali, catat URL, langkah reproduksi, hasil aktual, screenshot, browser, tanggal, dan dampak. Jangan menyimpulkan penyebab teknis tanpa bukti.

## H. Batasan

- Test case di atas adalah rancangan; belum ada hasil eksekusi yang diklaim.
- Fitur yang tidak tersedia harus dicatat sebagai BLOCKED atau Not Applicable dengan alasan, bukan dipaksakan.
- Registrasi hanya menggunakan data dummy dan akun yang dikendalikan penguji.
- Jangan melakukan percobaan berulang yang mengganggu website.
- Jangan menyelesaikan pembayaran atau membuat pesanan nyata.
