// SPDX-License-Identifier: Apache-2.0
// Regenerates docs/screenshots/v2-*.jpg from the built demo after running the guided tour.
// Usage: npx vite build && (npx vite preview --port 8787 &) && node scripts/screenshots.mjs [msedge|chrome]
import { chromium } from '@playwright/test';
const out = new URL('../../docs/screenshots/', import.meta.url);
const browser = await chromium.launch({ channel: process.argv[2] || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' });
await page.goto('http://localhost:8787');
await page.waitForSelector('body[data-ready="1"]');
await page.click('[data-testid=tour]');
await page.waitForSelector('body[data-tour="done"]', { timeout: 90_000 });
await page.waitForSelector('[data-testid=live] >> text=/block \\d+/', { timeout: 30_000 });
const shot = async (name, sel) => {
  const el = sel ? page.locator(sel).first() : page;
  await el.screenshot({ path: new URL(name, out).pathname.replace(/^\/([A-Za-z]:)/, '$1'), type: 'jpeg', quality: 85 });
  console.log('wrote', name);
};
await page.evaluate(() => window.scrollTo(0, 0));
await shot('v2-01-overview.jpg');
await shot('v2-02-public-ledger.jpg', '.pubbox');
await shot('v2-03-private-state.jpg', '.privbox');
await shot('v2-04-live-preview.jpg', '[data-testid=live]');
await shot('v2-05-circuit-log.jpg', 'section.card.wide >> nth=1');
await browser.close();
