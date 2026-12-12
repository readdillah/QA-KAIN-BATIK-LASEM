# White-box: Flow Graph dan Basis Path — jcart.js (keranjang)

Penyusun: Ridwan Abdillah · Tanggal: 12 Des 2026
Sumber kode: `/wp-content/themes/lapax-dev/oketoko/inc/jcart/jcart.js?ver=6.8.13`, dibaca dari file JavaScript publik yang dikirim ke browser (sisi klien; bukan audit backend). Nomor baris merujuk ke file tersebut.

## Fungsi add(form), baris 107–131

Logika yang terbaca: setelah AJAX berhasil, jika harga kosong **dan** tooltip ukuran sedang tersembunyi → tampilkan tooltip ukuran (baris 119–120); jika tidak, jika harga > 0 **dan** tooltip sedang tersembunyi → tampilkan tooltip (baris 121–122); lalu isi ulang kontainer keranjang dengan respons server dan panggil `updateExternal()` (baris 125–128).

```mermaid
flowchart TD
    N1[Mulai: ambil qty, price, add dari form] --> N2[jQuery.ajax kirim form.serialize]
    N2 --> N3{harga kosong dan sizetip tersembunyi?}
    N3 -- ya --> N4[Tampilkan sizetip]
    N3 -- tidak --> N5{harga > 0 dan tip tersembunyi?}
    N5 -- ya --> N6[Tampilkan tip]
    N5 -- tidak --> N7
    N4 --> N7[container.html respons; hapus jcart-buttons]
    N6 --> N7
    N7 --> N8[updateExternal]
    N8 --> N9[Selesai]
```

Titik keputusan (predikat): 2 → **V(G) = 2 + 1 = 3**. Kondisi majemuk (`&&`) menambah kebutuhan cakupan kondisi tetapi tidak mengubah jumlah basis path.

| Path | Kondisi | Input uji | Expected | Status |
|---|---|---|---|---|
| P1 | harga kosong, sizetip tersembunyi | Produk tanpa harga ("hubungi kami") yang memiliki tombol tambah | Tooltip ukuran tampil | Not Run (belum ditemukan produk tanpa harga yang bisa ditambahkan) |
| P2 | harga > 0, tip tersembunyi | Produk 1w-007 (Rp 180.000) | Tooltip tampil, popup "Berhasil ditambahkan" | **Executed**: popup "Berhasil ditambahkan ke keranjang belanja" tampil (`../bukti/BB-004-popup-berhasil-ditambahkan.jpg`). Efek ke isi keranjang: lihat DEF-010 |
| P3 | harga > 0, tip sudah tampil (klik kedua tanpa menunggu) | Klik tombol dua kali cepat pada produk berharga | Tidak menampilkan tooltip lagi | Not Run |

## Fungsi update(input), baris 133–166

Logika: ambil id item dan qty baru; **hanya jika `newQty` bernilai truthy** (baris 141) jalankan timer 1 detik lalu AJAX `jcartUpdate` dengan itemId, itemQty, token (baris 144–156). Handler `keydown` membatalkan timer bila tombol ditekan selain Tab, kode 9 (baris 161–164).

| Unit | Predikat | V(G) |
|---|---:|---:|
| update() | `if (newQty)` | 2 |
| handler keydown | `if (e.which != 9)` | 2 |

Pengamatan: satu-satunya pemeriksaan kuantitas di sisi klien adalah apakah nilainya kosong/falsy. Tidak ada pemeriksaan angka, nilai minimum, atau batas stok. Konsisten dengan DEF-011 (jumlah 2 untuk stok 1 diterima di tampilan). Apakah server menolaknya belum diuji.

| Path | Input | Expected | Status |
|---|---|---|---|
| U1 | newQty kosong | Tidak ada request | Not Run (butuh item di keranjang; lihat DEF-010) |
| U2 | newQty terisi | Request update dikirim setelah 1 detik | Not Run |

## Fungsi remove(link), baris 168 dst
Kode dipotong oleh alat baca; belum dianalisis. Status: Not Run.

## Ringkasan
| Fungsi | V(G) | Path teruji |
|---|---:|---|
| add | 3 | 1 dari 3 |
| update | 2 | 0 dari 2 |
| handler keydown | 2 | 0 dari 2 |
| remove | belum dianalisis | — |

Eksekusi sisa path menunggu DEF-010 direproduksi di browser biasa, karena tanpa isi keranjang jalur update/remove tidak dapat dijalankan.
