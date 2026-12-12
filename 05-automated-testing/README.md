# 05 — Automated Testing

Penanggung jawab: **Zulkifli** (draf awal dibuat 12 Des 2026; perlu review dan dijalankan oleh Zulkifli)

Tooling: Playwright (Node.js). Struktur: `tests/keywords.js` (kata kunci reusable, prinsip keyword-driven 29119-5) dan `tests/smoke.spec.js` (test case).
Semua skrip baca-saja, 1 worker, jeda 1,5 detik antar aksi, dijalankan manual (tidak terjadwal).

## Cara menjalankan
```
cd 05-automated-testing
npm install
npx playwright install chromium
npm test
```
Hasil dicatat di `hasil/` (salin keluaran terminal + screenshot laporan HTML).

## Status
| Item | Status |
|---|---|
| Skrip smoke (11 test: 8 halaman publik, 404, katalog, 2 pencarian, form registrasi) | Ditulis |
| Eksekusi skrip | **Not Run** (belum dijalankan; lingkungan penyusun tidak dapat mencapai situs lewat terminal) |
| Login, keranjang, checkout otomatis | Tidak dibuat: memerlukan akun/transaksi di situs pihak lain |
