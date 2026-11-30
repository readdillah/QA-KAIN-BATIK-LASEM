# Peta Fitur & Alur Pengguna

Penyusun: Ridwan · Observasi: 30 November 2026

```mermaid
flowchart TD
    A[Pengunjung buka beranda] --> B[Katalog / pencarian]
    B --> C[Halaman produk]
    C -->|ada harga & tombol beli| D[Tambah ke keranjang]
    C -->|harga 'hubungi kami'| W[Chat WhatsApp]
    D --> E[Keranjang]
    E --> F[Checkout: nama, email, no HP, alamat]
    F --> G[Biaya kirim & total tampil]
    G --> H[Pembayaran transfer bank]
    H --> I[Konfirmasi pembayaran]
    A --> R[Daftar member]
    R --> L[Login]
    L --> P[Lupa password]
    L --> E
```

## Modul dan kode test case
| Modul | Halaman / menu | Kode ID | Penguji utama |
|---|---|---|---|
| Registrasi | /daftar | REG | Rayhan (black-box), Ridwan (white-box JS) |
| Login & lupa password | Member Area, /login | LOG | Rayhan, Saviola (grey-box sesi) |
| Katalog & pencarian | Katalog, kolom Cari | CARI | Rayhan, Zulkifli (otomatis) |
| Keranjang | /cart | KRJ | Rayhan, Ridwan, Zulkifli |
| Cek ongkir | Cek Biaya Kirim, checkout | ONG | Rayhan, Ridwan, Saviola |
| Checkout | Checkout (berhenti sebelum konfirmasi akhir) | CO | Rayhan, Zulkifli |

## Batasan
Checkout diuji sampai sebelum konfirmasi akhir; tidak membuat pesanan palsu berulang.
