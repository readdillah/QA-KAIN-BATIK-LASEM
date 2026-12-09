# White-box Testing — Scope and Limits

Penyusun: Ridwan Abdillah  
Tanggal: 9 Desember 2026  
Status: Perencanaan; hasil eksekusi belum diisi

## Tujuan

Menentukan bagian kode yang dapat diperiksa secara struktural dan memisahkan pemeriksaan white-box dari pengujian perilaku black-box. White-box hanya dinyatakan selesai bila kode, jalur, test case, dan bukti eksekusinya tersedia.

## Akses yang tersedia

Objek yang tersedia bagi kelompok adalah website publik `https://kainbatiktulislasem.com/`. Source code backend, tema komersial, plugin, dan konfigurasi server tidak tersedia dalam repository kelompok. Karena itu, pengujian white-box penuh pada server tidak dapat diklaim.

## Cakupan yang dapat dilakukan

| Area | Cakupan | Bukti yang diperlukan | Status |
|---|---|---|---|
| JavaScript sisi klien | Memetakan fungsi validasi/form yang dapat dilihat melalui DevTools Sources | Nama file/fungsi, flow graph, dan screenshot | Not Run |
| Validasi form di browser | Menelusuri cabang validasi yang terlihat sebelum request dikirim | Flow graph, basis path, dan hasil uji input wajar | Not Run |
| Interaksi keranjang di browser | Memeriksa handler tambah/ubah/hapus bila kode tersedia | File/fungsi, jalur independen, dan bukti | Not Run |
| WordPress core | Hanya review referensi versi publik, bukan klaim audit instalasi server | Versi yang diamati dan batasan | Terbatas |
| Backend dan database | Tidak tersedia tanpa izin/source code pemilik | Surat/izin dan repository sumber | Tidak dapat dilakukan |

## Metode analisis

1. Catat URL dan waktu pengamatan.
2. Buka DevTools → Sources dan identifikasi file JavaScript milik aplikasi.
3. Pilih satu fungsi yang benar-benar dapat dibaca.
4. Gambar flow graph: simpul mewakili statement/keputusan dan panah mewakili alur.
5. Hitung cyclomatic complexity dengan `V(G) = E - N + 2` atau `jumlah keputusan + 1`.
6. Turunkan satu test case untuk setiap basis path independen.
7. Jalankan hanya input yang wajar dan tidak mengganggu layanan.
8. Simpan actual result dan bukti; jika kode tidak tersedia, tulis `Not Run` beserta alasannya.

## Kriteria pelaporan

- Jangan menyebut pemeriksaan JavaScript sebagai audit white-box backend.
- Jangan mengisi `Pass` atau `Fail` tanpa eksekusi yang dapat dibuktikan.
- Temuan dari tampilan, URL, atau respons jaringan dicatat sebagai black-box/grey-box sesuai sumber buktinya.
- Jika source code diperoleh dari pemilik, catat asal, versi/commit, dan izin penggunaannya.
