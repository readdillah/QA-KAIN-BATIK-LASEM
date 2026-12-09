# Risk Register — Kain Batik Tulis Lasem

Penyusun: Ridwan Abdillah  
Tanggal penyusunan: 9 Desember 2026  
Status: Draft untuk ditinjau kelompok

Dokumen ini menurunkan pendekatan pengujian berbasis risiko dari ISO/IEC/IEEE 29119-1:2022. Prioritas ditentukan dari dampak terhadap transaksi dan kemungkinan pengguna mengalami masalah pada alur tersebut.

## Skala penilaian

| Nilai | Kemungkinan | Dampak |
|---:|---|---|
| 1 | Jarang terjadi | Tidak mengganggu fungsi utama |
| 2 | Mungkin terjadi | Mengganggu sebagian informasi atau navigasi |
| 3 | Sering terjadi | Menghambat alur belanja atau akun |
| 4 | Sangat mungkin | Berpotensi menyebabkan transaksi/data pengguna bermasalah |

Skor risiko = kemungkinan × dampak.

## Daftar risiko

| ID | Area | Risiko | Kemungkinan | Dampak | Skor | Prioritas pengujian | Respons |
|---|---|---|---:|---:|---:|---|---|
| R-01 | Checkout | Data pelanggan, alamat, ongkos kirim, atau total pesanan tidak dihitung dengan benar | 3 | 4 | 12 | P1 | Uji alur checkout dengan data dummy sampai sebelum konfirmasi akhir |
| R-02 | Keranjang | Jumlah barang, stok, atau subtotal tidak berubah sesuai tindakan pengguna | 3 | 4 | 12 | P1 | Uji tambah, ubah jumlah, hapus, dan keranjang kosong |
| R-03 | Login/registrasi | Pengguna tidak dapat membuat akun atau masuk dengan data yang valid | 3 | 3 | 9 | P1 | Uji kelas input valid, kosong, format salah, dan kredensial salah |
| R-04 | Produk | Harga, status stok, ukuran, atau deskripsi pada halaman produk tidak konsisten | 3 | 3 | 9 | P2 | Bandingkan kartu produk, detail produk, dan data yang masuk ke keranjang |
| R-05 | Pencarian/katalog | Produk yang sesuai tidak ditemukan atau kategori mengarah ke konten yang tidak relevan | 3 | 2 | 6 | P2 | Uji kata kunci valid, tidak ditemukan, kosong, dan navigasi kategori |
| R-06 | Cek ongkir/resi | Pengguna tidak memperoleh informasi pengiriman atau hasilnya tidak jelas | 2 | 3 | 6 | P2 | Uji input kota/nomor resi dengan data uji yang aman |
| R-07 | Keamanan pasif | Header keamanan atau konfigurasi HTTPS tidak memadai | 2 | 3 | 6 | P2 | Observasi pasif melalui DevTools; tidak melakukan pemindaian aktif |
| R-08 | Kompatibilitas | Alur utama tidak nyaman atau tidak berfungsi pada browser/perangkat berbeda | 2 | 3 | 6 | P3 | Bandingkan Chrome, Firefox, dan viewport mobile |

## Aturan prioritas

- Risiko P1 harus diuji lebih dahulu dan memiliki bukti langkah serta hasil aktual.
- Risiko P2 diuji setelah alur transaksi dasar dapat dijalankan dengan aman.
- Risiko P3 digunakan untuk melengkapi evaluasi kualitas dan rekomendasi.
- Jika pengujian terhalang CAPTCHA, pembayaran nyata, atau akses yang tidak tersedia, status ditulis `Blocked` atau `Not Run`, bukan `Pass`.

## Batasan etis

Pengujian dilakukan terhadap situs produksi milik UMKM. Kelompok tidak membuat pesanan palsu berulang, tidak melakukan uji beban, tidak melewati CAPTCHA, tidak melakukan pemindaian keamanan aktif, dan tidak mengubah request secara manual untuk menembus validasi.
