# Hasil Pengujian Non-fungsional — Observasi Pasif

Waktu: 12 Des 2026, Chrome desktop, sampel tunggal (bukan rata-rata). Lighthouse, uji Firefox, dan uji perangkat mobile **belum dijalankan** (Not Run).

## Performa (halaman beranda, satu kali ukur)
| Metrik | Nilai |
|---|---|
| TTFB | 912 ms |
| DOMContentLoaded | 1.101 ms |
| Load event | 1.704 ms |
| Jumlah resource | 29 |
| Total transfer resource | ± 1.387 KB |
| Gambar terbesar | 1w-08.jpg ± 335 KB, 1w-09.jpg ± 327 KB |
Waktu fetch halaman lain berkisar 133–385 ms, kecuali `/katalog` 2.253 ms pada satu sampel.

## Keamanan pasif (header respons beranda)
Ada: `content-security-policy: upgrade-insecure-requests`, `content-encoding: br`, HTTPS aktif, tidak ada mixed content pada beranda.
Tidak terlihat: `strict-transport-security`, `x-frame-options`, `x-content-type-options`, `referrer-policy`, `permissions-policy`.
Terbuka: `x-powered-by: PHP/7.4.33` (versi PHP diumbar). `server: hcdn`, `platform: hostinger`.

## Aksesibilitas dan standar HTML
- Meta viewport `width=device-width, user-scalable=no`: pengguna tidak bisa memperbesar halaman dengan gestur zoom.
- 14 dari 14 gambar di beranda dan 21 dari 21 di halaman produk 3W005 tidak memiliki atribut `alt`.
- `<html lang="en">` padahal konten berbahasa Indonesia.

## Kompatibilitas
Hanya Chrome desktop yang dipakai. Firefox dan viewport mobile: Not Run.
