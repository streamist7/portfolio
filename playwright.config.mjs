import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    ...(process.env.PLAYWRIGHT_CHROME_PATH
      ? { launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROME_PATH } }
      : {})
  },
  webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory .preview',
    url: 'http://127.0.0.1:4173/portfolio/',
    reuseExistingServer: false
  }
});