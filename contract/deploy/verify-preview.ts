// SPDX-License-Identifier: Apache-2.0
//
// Reads the LIVE SourceSeal contract state from Midnight Preview's public indexer. No wallet, funds,
// proof server or secrets needed. Anyone (e.g. a judge) can run:   npm run verify:preview
import fs from 'node:fs';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { ContractState } from '@midnight-ntwrk/compact-runtime';
import { ledger } from '../src/managed/sourceseal/contract/index.js';
import { toHex } from '../src/witnesses.ts';
import { DEPLOYMENT_FILE, PREVIEW } from './config.ts';

const rec = JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, 'utf8'));
const address: string = process.argv[2] ?? rec.contractAddress;
console.log(`Network   : Midnight ${PREVIEW.networkId}`);
console.log(`Indexer   : ${PREVIEW.indexerHttpUrl}`);
console.log(`Contract  : ${address}\n`);

const pdp: any = indexerPublicDataProvider({ queryURL: PREVIEW.indexerHttpUrl, subscriptionURL: PREVIEW.indexerWsUrl });
const read = await pdp.queryContractState(address);
if (!read) throw new Error('contract not found on the indexer');
const l = ledger(read.contractState.deserialize({ v9: ContractState }).data);
const name = (id: Uint8Array) => new TextDecoder().decode(id).replace(/\0+$/, '');

console.log(`regulator key hash : ${toHex(l.regulator)}`);
console.log(`policy (v${l.policyVersion})      : excursion <= ${l.maxExcursionMinutes} min, defects <= ${l.maxDefectBps} bps`);
console.log(`approved suppliers : ${l.supplierCount} (Merkle leaves, no names)`);
console.log(`certified batches  : ${l.certifiedCount}`);
console.log('certificates:');
for (const [id, c] of l.certificates) {
  console.log(`  ${name(id).padEnd(18)} status=${c.status === 0 ? 'active  ' : 'recalled'} policy=v${c.policyVersion} qaCommitment=${toHex(c.qaCommitment).slice(0, 16)}… ownerTag=${toHex(c.ownerTag).slice(0, 16)}…`);
}
console.log('selectively disclosed reports:');
for (const [id, r] of l.disclosedReports) console.log(`  ${name(id).padEnd(18)} excursion=${r.excursionMinutes} min, defects=${r.defectBps} bps`);
process.exit(0);
