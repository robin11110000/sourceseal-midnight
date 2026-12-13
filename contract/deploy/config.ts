// SPDX-License-Identifier: Apache-2.0
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const CONTRACT_ROOT = path.resolve(here, '..');
export const ZK_ASSETS_DIR = path.resolve(CONTRACT_ROOT, 'src/managed/sourceseal');
/** v1 deployment (Wave 3 submission). Kept for reference and decoded by the live web panel. */
export const DEPLOYMENT_FILE_V1 = path.resolve(CONTRACT_ROOT, '..', 'deployments', 'preview.json');
/** v2 deployment, written by `npm run deploy:preview`. */
export const DEPLOYMENT_FILE = path.resolve(CONTRACT_ROOT, '..', 'deployments', 'preview-v2.json');

/**
 * Midnight Preview (Ledger 9). Preprod's public indexer/RPC were decommissioned on 2026-10-09
 * (moved behind Blockfrost), so Preview is the testnet with open public endpoints.
 */
export const PREVIEW = {
  networkId: 'preview' as const,
  indexerHttpUrl: process.env.MIDNIGHT_INDEXER_HTTP_URL ?? 'https://indexer.preview.midnight.network/api/v4/graphql',
  indexerWsUrl: process.env.MIDNIGHT_INDEXER_WS_URL ?? 'wss://indexer.preview.midnight.network/api/v4/graphql/ws',
  nodeWsUrl: process.env.MIDNIGHT_NODE_WS_URL ?? 'wss://rpc.preview.midnight.network',
  // Default to a LOCAL proof server (docker run -p 6300:6300 midnightntwrk/proof-server:9.0.2).
  // Set MIDNIGHT_PROOF_SERVER_URL=https://proof-server.preview.midnight.network to use Midnight's hosted one.
  provingServerUrl: process.env.MIDNIGHT_PROOF_SERVER_URL ?? 'http://127.0.0.1:6300',
  faucetUrl: 'https://faucet.preview.midnight.network/',
};

export type Secrets = { masterSeed: Uint8Array; privateStatePassword: string; path: string };

/**
 * Burner-wallet secrets live OUTSIDE the repository (~/.sourceseal/preview.env) and are never printed.
 */
export function loadOrCreateSecrets(): Secrets {
  const file = process.env.SOURCESEAL_SECRET_FILE ?? path.join(os.homedir(), '.sourceseal', 'preview.env');
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const content =
      `SOURCESEAL_PREVIEW_SEED=${crypto.randomBytes(32).toString('hex')}\n` +
      `SOURCESEAL_PRIVATE_STATE_PASSWORD=${crypto.randomBytes(18).toString('base64url')}Aa1!\n`;
    fs.writeFileSync(file, content, { mode: 0o600 });
  }
  const raw = fs.readFileSync(file, 'utf8');
  const seed = raw.match(/^SOURCESEAL_PREVIEW_SEED=([0-9a-fA-F]{64})$/m)?.[1];
  const pw = raw.match(/^SOURCESEAL_PRIVATE_STATE_PASSWORD=(.+)$/m)?.[1];
  if (!seed || !pw) throw new Error(`Malformed secret file ${file}`);
  return { masterSeed: Uint8Array.from(Buffer.from(seed, 'hex')), privateStatePassword: pw.trim(), path: file };
}
