// SPDX-License-Identifier: Apache-2.0
//
// Reads the LIVE SourceSeal contract state from Midnight Preview's public indexer. No wallet, funds,
// proof server or secrets needed. Anyone (e.g. a judge) can run:   npm run verify:preview
// Uses the v2 deployment if deployments/preview-v2.json exists, otherwise the v1 deployment.
import fs from 'node:fs';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { ContractState } from '@midnight-ntwrk/compact-runtime';
import { ledger as ledgerV2 } from '../src/managed/sourceseal/contract/index.js';
import { ledger as ledgerV1 } from '../src/managed/sourceseal-v1/contract/index.js';
import { toHex } from '../src/witnesses.ts';
import { decodeTemp } from '../src/attestor.ts';
import { DEPLOYMENT_FILE, DEPLOYMENT_FILE_V1, PREVIEW } from './config.ts';

const isV2 = fs.existsSync(DEPLOYMENT_FILE);
const rec = JSON.parse(fs.readFileSync(isV2 ? DEPLOYMENT_FILE : DEPLOYMENT_FILE_V1, 'utf8'));
const address: string = process.argv[2] ?? rec.contractAddress;
console.log(`Network   : Midnight ${PREVIEW.networkId}`);
console.log(`Indexer   : ${PREVIEW.indexerHttpUrl}`);
console.log(`Contract  : ${address} (SourceSeal v${isV2 ? 2 : 1})\n`);

const pdp: any = indexerPublicDataProvider({ queryURL: PREVIEW.indexerHttpUrl, subscriptionURL: PREVIEW.indexerWsUrl });
const read = await pdp.queryContractState(address);
if (!read) throw new Error('contract not found on the indexer');
const data = read.contractState.deserialize({ v9: ContractState }).data;
const name = (id: Uint8Array) => new TextDecoder().decode(id).replace(/\0+$/, '');

if (!isV2) {
  const l = ledgerV1(data);
  console.log(`regulator key hash : ${toHex(l.regulator)}`);
  console.log(`policy (v${l.policyVersion})      : excursion <= ${l.maxExcursionMinutes} min, defects <= ${l.maxDefectBps} bps`);
  console.log(`approved suppliers : ${l.supplierCount}`);
  console.log(`certified batches  : ${l.certifiedCount}`);
  for (const [id, c] of l.certificates)
    console.log(`  ${name(id).padEnd(18)} status=${c.status === 0 ? 'active  ' : 'recalled'} policy=v${c.policyVersion}`);
} else {
  const l = ledgerV2(data);
  const now = Date.now() / 1000;
  console.log(`regulator key hash : ${toHex(l.regulator)}`);
  console.log(`policy (v${l.policyVersion})      : ${decodeTemp(l.minTempDeci)}–${decodeTemp(l.maxTempDeci)} C, <= ${l.maxExcursionMinutes} min out of range, <= ${l.maxDefectBps} bps, anonymity set >= ${l.minSuppliers}`);
  console.log(`trust epoch        : ${l.epoch} (accepting certificates from epoch >= ${l.minAcceptedEpoch})`);
  console.log(`approved suppliers : ${l.supplierCount} (Merkle leaves, no names)`);
  console.log(`accredited loggers : ${l.attestorCount} (P-256 key commitments)`);
  console.log(`certified lots     : ${l.certifiedCount}`);
  for (const [id, c] of l.certificates) {
    const status = c.status !== 0 ? 'recalled' : c.epoch < l.minAcceptedEpoch ? 'revoked ' : Number(c.validUntil) <= now ? 'expired ' : 'active  ';
    console.log(`  lot ${toHex(id).slice(0, 16)}… status=${status} policy=v${c.policyVersion} epoch=${c.epoch} validUntil=${new Date(Number(c.validUntil) * 1000).toISOString().slice(0, 10)}`);
  }
  for (const [id, r] of l.disclosedReports)
    console.log(`  disclosed ${toHex(id).slice(0, 16)}…: ${r.readings.map(decodeTemp).join(', ')} C every ${r.intervalMinutes} min, ${r.defectBps} bps`);
}
process.exit(0);
