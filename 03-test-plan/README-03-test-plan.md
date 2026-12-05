# 03 — Test Plan

## Tujuan
Folder ini berisi dokumen perencanaan pengujian website Kain Batik Tulis Lasem
(https://kainbatiktulislasem.com/). Test plan menjadi pedoman untuk menentukan
ruang lingkup, pendekatan, prioritas risiko, lingkungan, data, kriteria, dan
urutan pelaksanaan pengujian.

## Objek Pengujian
- Nama: Kain Batik Tulis Lasem
- URL: https://kainbatiktulislasem.com/
- Jenis: Website toko online UMKM batik tulis

## Ruang Lingkup
Pengujian direncanakan mencakup:
- Beranda dan navigasi.
- Katalog, kategori, pencarian, dan detail produk.
- Registrasi, login, dan lupa password.
- Keranjang belanja.
- Informasi/perhitungan ongkos kirim.
- Checkout sampai sebelum konfirmasi akhir atau pembayaran.
- Pemeriksaan non-fungsional dasar seperti responsivitas, kompatibilitas,
  usability, aksesibilitas dasar, dan performa awal.

Fitur yang benar-benar tersedia harus dikonfirmasi saat observasi dan eksekusi.
Daftar ini merupakan rencana, bukan bukti bahwa fitur telah berhasil diuji.

## Metode Pengujian
1. **Black-box:** menguji perilaku dari sisi pengguna menggunakan teknik
   Equivalence Partitioning, Boundary Value Analysis, decision table,
   state transition, dan error guessing.
2. **White-box terbatas:** hanya meninjau kode sisi klien yang tersedia secara
   sah. Kode backend yang tidak tersedia tidak boleh diklaim telah diuji.
3. **Grey-box:** mengamati request/response, cookie, dan sesi melalui browser
   selama penggunaan normal serta dengan akun uji milik tim.
4. **Automated testing:** menggunakan Playwright untuk skenario smoke test
   dan regresi yang stabil serta tidak merusak data.
5. **Non-fungsional:** pemeriksaan dasar performa, responsivitas,
   kompatibilitas, usability, dan aksesibilitas.

## Prioritas Risiko
- **P1 — Tinggi:** registrasi, login, keranjang, ongkir, dan checkout.
- **P2 — Sedang:** katalog, pencarian, kategori, dan detail produk.
- **P3 — Rendah:** navigasi umum dan informasi pendukung.

Prioritas dapat diperbarui berdasarkan hasil observasi dan penilaian risiko.

## Lingkungan dan Data Uji
- Browser utama: Google Chrome; browser pembanding dicatat saat pengujian.
- Perangkat: laptop/desktop dan simulasi viewport ponsel.
- Otomasi: Node.js dan Playwright; versi dicatat pada laporan.
- Gunakan akun dan data dummy yang dikendalikan oleh tim.
- Jangan menyimpan kata sandi, token sesi, atau data pribadi pada repository.

## Batasan dan Etika
- Website merupakan sistem produksi milik pihak lain.
- Pengujian harus mengikuti penggunaan normal dan izin yang tersedia.
- Tidak melakukan spam, uji beban, eksploitasi, atau akses akun pihak lain.
- Tidak membuat transaksi atau pembayaran nyata.
- Checkout dihentikan sebelum konfirmasi akhir/pembayaran.
- Catat fitur yang tidak tersedia atau tidak dapat diuji sebagai Blocked/Not Run.

## Kriteria Masuk
- URL target dapat diakses.
- Fitur yang diuji dapat dijangkau.
- Lingkungan dan data uji telah disiapkan.
- Batasan serta izin pengujian dipahami oleh anggota tim.

## Kriteria Keluar
- Setiap test case memiliki status PASS, FAIL, BLOCKED, atau NOT RUN.
- Setiap FAIL memiliki bukti dan catatan defect.
- Hasil otomatis dan konfigurasi pengujian disimpan.
- Keterbatasan pengujian dijelaskan dalam laporan akhir.

## Format Test Case
Setiap test case minimal memuat:
ID, modul, tujuan, prasyarat, data uji, langkah, hasil yang diharapkan,
hasil aktual, status, tanggal/penguji, dan bukti.

## Definisi Status
- **PASS:** hasil aktual sesuai dengan hasil yang diharapkan.
- **FAIL:** hasil aktual tidak sesuai dengan hasil yang diharapkan.
- **BLOCKED:** pengujian tidak dapat dilanjutkan karena kendala.
- **NOT RUN:** test case belum dieksekusi.

## Isi Folder
- `README.md` — petunjuk dan ringkasan folder.
- `test-plan.md` — dokumen test plan lengkap.

## Catatan
Dokumen ini merupakan pedoman perencanaan. Jangan menandai test case sebagai
PASS atau FAIL sebelum pengujian benar-benar dilakukan dan bukti dicatat.
