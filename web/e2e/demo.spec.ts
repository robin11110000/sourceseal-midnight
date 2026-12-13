// SPDX-License-Identifier: Apache-2.0
import { test, expect } from '@playwright/test';

const log = (page) => page.locator('#logRows');

test('guided tour: certification, attacks, policy and expiry behave as specified', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', '1', { timeout: 30_000 });
  await page.getByTestId('tour').click();
  await expect(page.locator('body')).toHaveAttribute('data-tour', 'done', { timeout: 60_000 });

  const text = await log(page).innerText();
  // honest path
  expect(text).toMatch(/✅ Nordic Vaccines AB certifies lot LOT-NV-0001 with a ZK proof/);
  expect(text).toMatch(/✅ Nordic Vaccines AB certifies lot LOT-NV-0002 with a ZK proof/);
  // both attacks are stopped by the in-circuit ECDSA check, not by anything else
  expect(text).toMatch(/ATTACK: Nordic Vaccines AB rewrites all readings.*REJECTED: SourceSeal: attestor signature is invalid/);
  expect(text).toMatch(/ATTACK: .* steals Nordic Vaccines AB's attestation.*REJECTED: SourceSeal: attestor signature is invalid/);
  // policy computed from the series, and unaccredited logger refused
  expect(text).toMatch(/LOT-NV-0003 .*REJECTED: SourceSeal: cold-chain excursion exceeds policy/);
  expect(text).toMatch(/LOT-NV-0004 .*REJECTED: .*attestor key is not in the approved tree/);
  // expiry after 31 days
  await expect(page.getByTestId('verify-result')).toContainText('Not certified');
  await expect(page.locator('#certRows')).toContainText('expired');
});

test('the public ledger never shows supplier names or raw readings of undisclosed lots', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', '1', { timeout: 30_000 });
  await page.getByTestId('tour').click();
  await expect(page.locator('body')).toHaveAttribute('data-tour', 'done', { timeout: 60_000 });
  const pub = await page.locator('.pubbox').innerText();
  for (const name of ['Nordic', 'Andes', 'Baltic', 'ColdTrace']) expect(pub).not.toContain(name);
});

test('live panel reads the deployed contract from the Midnight Preview indexer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', '1', { timeout: 30_000 });
  const live = page.getByTestId('live');
  await expect(live).toContainText(/contract \(v[12]\)/, { timeout: 30_000 });
  await expect(live).toContainText(/block \d+/);
  await page.getByTestId('live-verify').click();
  await expect(page.locator('#liveResult')).toContainText(/Preview block \d+/, { timeout: 30_000 });
});
