// Lapisan "keyword" (prinsip 29119-5): test case hanya memanggil fungsi bernama ini.
const JEDA_MS = 1500; // batas etis beban server
const jeda = (page) => page.waitForTimeout(JEDA_MS);

async function bukaHalaman(page, path) {
  const res = await page.goto(path);
  await jeda(page);
  return res;
}
async function periksaStatus(res, status) {
  if (res.status() !== status) throw new Error(`Status ${res.status()} != ${status}`);
}
async function cariProduk(page, kata) {
  const res = await page.goto(`/?s=${encodeURIComponent(kata)}`);
  await jeda(page);
  return res;
}
async function hitungProdukDiKatalog(page) {
  return page.locator('form input[name="my-item-id"]').count();
}
module.exports = { bukaHalaman, periksaStatus, cariProduk, hitungProdukDiKatalog };
