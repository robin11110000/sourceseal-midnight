// SPDX-License-Identifier: Apache-2.0
//
// Live connection to the SourceSeal contract DEPLOYED on Midnight Preview.
//
// A buyer or customs officer needs no wallet: verification is a read of public contract state.
// This module queries Midnight's public Preview indexer (GraphQL, CORS-enabled) straight from the
// browser, deserializes the on-chain ContractState with @midnight-ntwrk/compact-runtime and decodes it
// with the compiled contract's own `ledger()` function. Nothing here is mocked.
//
// v2 is used when deployments/preview-v2.json exists (written by `npm run deploy:preview`);
// otherwise the original v1 deployment (deployments/preview.json) is decoded with the v1 layout.
import { ContractState } from '@midnight-ntwrk/compact-runtime';
import { ledger as ledgerV2, pureCircuits } from '../../contract/src/managed/sourceseal/contract/index.js';
import { ledger as ledgerV1 } from '../../contract/src/managed/sourceseal-v1/contract/index.js';
import { batchRefOf, decodeTemp } from '../../contract/src/attestor.ts';

export const INDEXER = 'https://indexer.preview.midnight.network/api/v4/graphql';

type Deployment = { contractAddress: string; deployTxId?: string; deployBlockHeight?: string; version?: number; steps?: { circuit: string; txId: string; blockHeight?: string; note?: string }[] };

declare global {
  interface ImportMeta {
    glob(pattern: string, options: { eager: true; import: 'default' }): Record<string, unknown>;
  }
}

const records = import.meta.glob('../../deployments/preview*.json', { eager: true, import: 'default' }) as Record<string, Deployment>;
const v2 = Object.entries(records).find(([k]) => k.endsWith('preview-v2.json'))?.[1];
const v1 = Object.entries(records).find(([k]) => k.endsWith('preview.json'))?.[1];
export const deployment: (Deployment & { version: 1 | 2 }) | undefined = v2 ? { ...v2, version: 2 } : v1 ? { ...v1, version: 1 } : undefined;

const hexToBytes = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], (h) => parseInt(h, 16));
const toHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const text = (b: Uint8Array) => new TextDecoder().decode(b).replace(/\0+$/, '');

async function fetchState(address: string) {
  const query = `query($a: HexEncoded!) { contractAction(address: $a) { state transaction { hash block { height timestamp } } } }`;
  const res = await fetch(INDEXER, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables: { a: address } }),
  });
  if (!res.ok) throw new Error(`indexer HTTP ${res.status}`);
  const json = await res.json();
  const action = json?.data?.contractAction;
  if (!action) throw new Error(json?.errors?.[0]?.message ?? 'contract not found on the Preview indexer');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cs = (ContractState as any).deserialize(hexToBytes(action.state));
  return { data: cs.data, lastTx: action.transaction.hash as string, height: action.transaction.block.height as number, time: action.transaction.block.timestamp as number };
}

export type LiveView = {
  version: 1 | 2;
  address: string;
  lastTx: string;
  height: number;
  time: string;
  summary: Record<string, string | number>;
  certificates: { lot: string; status: string; policyVersion: number; detail: string }[];
  steps: Deployment['steps'];
};

export async function readLive(): Promise<LiveView> {
  if (!deployment) throw new Error('no deployment record in deployments/');
  const s = await fetchState(deployment.contractAddress);
  const base = { version: deployment.version, address: deployment.contractAddress, lastTx: s.lastTx, height: s.height, time: new Date(s.time).toISOString().replace('T', ' ').slice(0, 19) + ' UTC', steps: deployment.steps };
  if (deployment.version === 1) {
    const l = ledgerV1(s.data);
    return {
      ...base,
      summary: {
        'policy': `excursion ≤ ${l.maxExcursionMinutes} min, defects ≤ ${l.maxDefectBps} bps (v${l.policyVersion})`,
        'approved suppliers': Number(l.supplierCount),
        'certified lots': Number(l.certifiedCount),
      },
      certificates: [...l.certificates].map(([id, c]) => ({
        lot: text(id), status: c.status === 0 ? 'active' : 'recalled', policyVersion: Number(c.policyVersion),
        detail: `owner tag ${toHex(c.ownerTag).slice(0, 12)}…`,
      })),
    };
  }
  const l = ledgerV2(s.data);
  const nowS = Date.now() / 1000;
  return {
    ...base,
    summary: {
      'policy': `${decodeTemp(l.minTempDeci)}–${decodeTemp(l.maxTempDeci)} °C, ≤ ${l.maxExcursionMinutes} min, ≤ ${l.maxDefectBps} bps, anonymity set ≥ ${l.minSuppliers} (v${l.policyVersion})`,
      'approved suppliers': Number(l.supplierCount),
      'accredited attestors': Number(l.attestorCount),
      'trust epoch': `${l.epoch} (certificates from epoch ≥ ${l.minAcceptedEpoch} accepted)`,
      'certified lots': Number(l.certifiedCount),
    },
    certificates: [...l.certificates].map(([id, c]) => ({
      lot: `lot hash ${toHex(id).slice(0, 12)}…`,
      status: c.status !== 0 ? 'recalled' : c.epoch < l.minAcceptedEpoch ? 'revoked epoch' : Number(c.validUntil) <= nowS ? 'expired' : 'active',
      policyVersion: Number(c.policyVersion),
      detail: `epoch ${c.epoch}, valid until ${new Date(Number(c.validUntil) * 1000).toISOString().slice(0, 10)}`,
    })),
  };
}

/** Buyer verification of a physical lot reference against the LIVE chain. */
export async function verifyLive(label: string): Promise<{ ok: boolean; reason: string; height: number }> {
  if (!deployment) throw new Error('no deployment record');
  const s = await fetchState(deployment.contractAddress);
  if (deployment.version === 1) {
    const l = ledgerV1(s.data);
    const key = batchRefOf(label);
    if (!l.certificates.member(key)) return { ok: false, reason: 'no certificate for this lot on Preview', height: s.height };
    const c = l.certificates.lookup(key);
    return c.status === 0
      ? { ok: true, reason: `active certificate (policy v${c.policyVersion})`, height: s.height }
      : { ok: false, reason: 'certificate was RECALLED by the regulator', height: s.height };
  }
  const l = ledgerV2(s.data);
  const key = pureCircuits.lotHashOf(batchRefOf(label));
  if (!l.certificates.member(key)) return { ok: false, reason: 'no certificate for this lot on Preview', height: s.height };
  const c = l.certificates.lookup(key);
  if (c.status !== 0) return { ok: false, reason: 'certificate was RECALLED by the regulator', height: s.height };
  if (c.epoch < l.minAcceptedEpoch) return { ok: false, reason: 'issued in a revoked trust epoch', height: s.height };
  if (Number(c.validUntil) <= Date.now() / 1000) return { ok: false, reason: 'certificate has EXPIRED', height: s.height };
  return { ok: true, reason: `active, policy v${c.policyVersion}, valid until ${new Date(Number(c.validUntil) * 1000).toISOString().slice(0, 10)}`, height: s.height };
}
