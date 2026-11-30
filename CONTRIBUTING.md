# Panduan Kontribusi Kelompok 8

> Belum terbiasa dengan Git? Semua langkah bisa dikerjakan **lewat browser** tanpa install apa pun — lihat [Panduan Kerja Anggota, bagian 3](00-admin/PANDUAN-ANGGOTA.md#3-cara-kerja-di-github-lewat-browser). Halaman ini untuk yang memakai Git di komputer.

## 1. Persiapan sekali saja

```bash
git clone https://github.com/<pemilik-repo>/<nama-repo>.git
cd <nama-repo>
git config user.name  "Nama Anda"
git config user.email "email-yang-terdaftar-di-akun-github@contoh.com"
```

Email harus sama dengan email yang terdaftar di akun GitHub Anda (Settings → Emails). Jika berbeda, commit tidak tercatat di profil dan grafik kontribusi Anda.

## 2. Alur kerja harian

```bash
git checkout main
git pull                                   # ambil perubahan terbaru
git checkout -b nama/topik                 # contoh: rayhan/blackbox-login
# ... kerjakan satu bagian kecil ...
git add <file>
git commit -m "test(blackbox): test case login"
git push -u origin nama/topik
```

Lalu buka **Pull Request** ke `main` dan minta satu anggota lain me-review.

## 3. Format pesan commit

```
tipe(area): deskripsi singkat
```

| Tipe | Dipakai untuk |
|---|---|
| `docs` | Dokumen: ringkasan standar, test plan, laporan, jurnal, wawancara |
| `test` | Test case, hasil eksekusi, bukti uji |
| `feat` | Skrip/keyword otomasi baru |
| `fix` | Perbaikan isi atau skrip |
| `chore` | Struktur folder, konfigurasi, rapikan file |
| `ci` | Workflow GitHub Actions |

Contoh: `docs(standar): ringkasan ISO 25010`, `test(blackbox): eksekusi registrasi`, `feat(auto): tes keranjang`.

## 4. Aturan

1. Commit dari akun GitHub sendiri. Jangan commit atas nama anggota lain.
2. Satu commit = satu perubahan nyata dan kecil. Jangan membuat commit kosong atau sekadar mengubah spasi.
3. Push minimal sekali sehari; jangan menumpuk pekerjaan di akhir.
4. Saat merge Pull Request pilih **Create a merge commit** atau **Rebase and merge** — **jangan Squash and merge**, karena commit tiap anggota akan dilebur menjadi satu.
5. Review Pull Request anggota lain dengan komentar yang substantif.
6. Jangan commit password, isi `.env`, token, atau data pribadi.
7. Rekaman wawancara tidak diunggah; cukup transkrip/ringkasan yang disetujui narasumber.
8. Patuhi batasan pengujian di README: tanpa pesanan palsu berulang, tanpa uji beban, tanpa scan keamanan aktif, tanpa melewati captcha.
9. Bila tugas hari itu terhambat, kerjakan tugas hari berikutnya di [jadwal](00-admin/jadwal.md).

## 5. Penamaan file bukti

`04-manual-testing/<kategori>/bukti/<ID-test-case>_<keterangan>.png` — contoh: `BB-REG-003_email-tanpa-at.png`.
