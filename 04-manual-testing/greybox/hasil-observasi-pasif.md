# Hasil Grey-box — Observasi Struktur Form dan Respons

Waktu: 12 Des 2026 · Sumber: HTML dan respons halaman publik lewat browser (tanpa memodifikasi request, tanpa kirim form).

## Struktur form teramati
| Halaman | Metode / action | Field (tanda * = required di HTML) |
|---|---|---|
| /daftar | POST /daftar | first_name*, last_name*, custhp*, user_email*, password*, password_confirmation*, captcha_code*, terms* , token hidden `oke_register` |
| /login | POST /login | user_email*, password*, remember, hidden `oke_login`, `redirect_to` |
| /cart (checkout) | POST /cart | okecart*, address*, pilihkurir*, pengiriman*, email*, info, captcha_code*, hidden jcartToken, ongkir, nama, telpon, alamat, propinsi, kota |
| /cart (ubah alamat) | POST | nama_edit*, telpon_edit*, alamat_edit*, propinsi/kota/kecamatan_edit*, kodepos_edit |
| /konfirmasi | POST /konfirmasi | invoice*, tgl_transfer*, jmlh_transfer*, rek_tujuan*, nama/hp/email_cust*, upbukti (file), message, captcha_code* |
| Form tambah ke keranjang | POST | hidden: jcartToken, my-item-id/name/berat/url/qty/price/thumb |

## Temuan grey-box
- Data harga, berat, dan nama produk dikirim lewat field hidden di sisi klien (`my-item-price`, `my-item-berat`). Server harus menghitung ulang harga; **belum diuji** (menguji manipulasi nilai hidden melanggar batasan etis di test plan, jadi tidak dilakukan).
- Token CSRF-like `jcartToken` ada pada form keranjang; form login/daftar menampilkan field hidden `oke_login`/`oke_register`, tanpa nonce WordPress yang terlihat. Perlu verifikasi apakah ada proteksi CSRF lain.
- Captcha dipakai pada registrasi, checkout, dan konfirmasi pembayaran; fungsi `refresh_captcha` ada di oketoko.js.
- Pencarian memakai GET `/?s=`; tidak ada status error pada kata kunci tidak ditemukan (HTTP 200).
- Halaman `/login?action=reset-password` ada (tautan lupa password).

## Alur tambah-ke-keranjang (dari kode jcart.js)
Tombol tambah memanggil `add(form)`: AJAX (jQuery) mengirim `form.serialize()` plus nama tombol; respons server berupa HTML keranjang yang langsung dimasukkan ke kontainer. Perubahan jumlah memakai AJAX `jcartUpdate` dengan `itemId`, `itemQty`, `jcartToken` (tertunda 1 detik setelah ketikan terakhir). Alat pemantau jaringan di sesi ini tidak menangkap permintaan XHR tersebut, jadi URL dan isi respons aktualnya **belum terverifikasi**; harus diambil di DevTools → Network oleh anggota dengan browser biasa (sekaligus bahan DEF-010).

## Status
Observasi struktur: selesai. Test case grey-box yang butuh pengiriman form, pemantauan cookie sesi setelah login, dan analisis request ongkir: **Not Run**.
