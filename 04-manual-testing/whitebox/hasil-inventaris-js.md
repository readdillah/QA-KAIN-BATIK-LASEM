# Hasil White-box Sisi Klien — Inventaris JavaScript

Penyusun: Ridwan Abdillah · Pengamatan: 12 Des 2026 · Lingkup: JS sisi klien saja (lihat `scope-and-limits.md`; bukan audit backend)

## Inventaris file (dari tag script beranda)
| File | Ukuran | Fungsi terdeteksi | Catatan |
|---|---:|---|---|
| `themes/lapax-dev/oketoko/assets/oketoko.js` (ver 1.1) | 10.850 karakter / 352 baris | refresh_captcha, getVoucher, delVoucher, pilihOngkir, cekOngkirCustom, getTotalHarga, getIDtrx, tripay | 12 pernyataan `if`, 2 pemanggilan AJAX; logika captcha, voucher, ongkir, total, dan inisiasi pembayaran |
| `themes/lapax-dev/oketoko/inc/jcart/jcart.js` (ver 6.8.13) | 6.637 karakter / 221 baris | updateExternal, add, update, remove | 9 pernyataan `if`; logika keranjang |
| `plugins/image-watermark/js/no-right-click.js` (ver 1.8.0) | 6.054 karakter / 258 baris | 9 fungsi (IwNRC*) | plugin pemblokir klik kanan; bukan logika bisnis |
| `themes/lapax-dev/assets/js/jquery.min.js` | — | — | header file menyebut jQuery v2.2.4 |

## Analisis kompleksitas awal — jcart.js
Berdasarkan baris kondisi yang terbaca (operator pembanding tidak tertangkap penuh oleh alat baca; **perlu verifikasi di DevTools → Sources**):

| Fungsi | Baris kondisi | Titik keputusan | V(G) = keputusan + 1 |
|---|---|---:|---:|
| add(form) | 119, 121 (`if` / `else if` terkait harga kosong dan tooltip) | 2 | 3 |
| update(input) | 141 (`if (newQty)`); handler keydown 162 | 1 + 1 | 2 (+2 handler) |
| remove(link) | tidak ada kondisi terbaca | 0 | 1 |
| updateExternal | 63, 86, 89, 92 (tooltip dan penanganan status 404/500/parsererror/timeout) | 4 | 5 |

Basis path untuk `add()` (V(G)=3): (1) harga kosong atau tip tersembunyi, (2) harga > 0 dan tip tersembunyi, (3) tidak memenuhi keduanya. Test case jalur ini **belum dieksekusi** (Not Run): perlu menjalankan tambah-ke-keranjang di browser dengan bukti screenshot.

Rincian flow graph dan basis path yang sudah diverifikasi dari kode: lihat [jcart-flow-graph.md](jcart-flow-graph.md).

## Status
Inventaris dan estimasi kompleksitas: selesai. Flow graph (Mermaid) untuk add() sudah dibuat; eksekusi basis path baru 1 dari 3 jalur add().
