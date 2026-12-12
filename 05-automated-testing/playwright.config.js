// Konfigurasi sengaja konservatif: 1 worker, tanpa paralel, agar tidak membebani server toko UMKM.
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 30000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'https://kainbatiktulislasem.com', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
});
