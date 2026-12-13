import { defineConfig } from '@playwright/test';

// Local runs use an installed Edge/Chrome (PW_CHANNEL=msedge|chrome); CI installs Playwright's Chromium.
export default defineConfig({
  testDir: './e2e',
  timeout: 90_000,
  use: { baseURL: 'http://localhost:8787', channel: process.env.PW_CHANNEL || undefined },
  webServer: { command: 'npx vite preview --port 8787 --strictPort', url: 'http://localhost:8787', reuseExistingServer: true },
});
