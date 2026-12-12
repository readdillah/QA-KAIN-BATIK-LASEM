// Smoke test baca-saja: tidak login, tidak kirim form, tidak membuat pesanan.
const { test, expect } = require('@playwright/test');
const k = require('./keywords');

const halamanPublik = ['/', '/katalog', '/daftar', '/login', '/cart', '/cek-biaya-kirim', '/cek-resi', '/konfirmasi'];

for (const path of halamanPublik) {
  test(`AUTO-PAGE ${path} dapat dibuka (200)`, async ({ page }) => {
    const res = await k.bukaHalaman(page, path);
    await k.periksaStatus(res, 200);
  });
}

test('AUTO-404 halaman tidak ada mengembalikan 404', async ({ page }) => {
  const res = await k.bukaHalaman(page, '/halaman-tidak-ada-xyz');
  await k.periksaStatus(res, 404);
});

test('AUTO-KAT katalog memuat produk', async ({ page }) => {
  await k.bukaHalaman(page, '/katalog');
  expect(await k.hitungProdukDiKatalog(page)).toBeGreaterThan(0);
});

test('AUTO-CARI pencarian kata valid mengembalikan hasil', async ({ page }) => {
  await k.cariProduk(page, 'batik');
  await expect(page.locator('h1', { hasText: 'Hasil Penelusuran' })).toBeVisible();
});

test('AUTO-CARI-NOL pencarian tidak ditemukan menampilkan pesan', async ({ page }) => {
  await k.cariProduk(page, 'zzzqqq');
  await expect(page.getByText('Tidak ada hasil untuk penelusuran')).toBeVisible();
});

test('AUTO-REG form registrasi memuat field wajib', async ({ page }) => {
  await k.bukaHalaman(page, '/daftar');
  for (const n of ['first_name', 'last_name', 'custhp', 'user_email', 'password', 'password_confirmation', 'captcha_code']) {
    await expect(page.locator(`form[action$="/daftar"] [name="${n}"]`)).toHaveCount(1);
  }
});
