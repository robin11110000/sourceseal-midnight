// SPDX-License-Identifier: Apache-2.0
//
// Deploys SourceSeal to Midnight Preview and runs a REAL on-chain lifecycle:
//   deploy → approveSupplier → certifyBatch → discloseBatchReport → certifyBatch → recallBatch
// Idempotent: progress is recorded in deployments/preview.json and re-runs resume where they stopped.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { CompiledContract } from '@midnight-ntwrk/compact-js';
import { ContractState } from '@midnight-ntwrk/compact-runtime';
import { deployContract, findDeployedContract } from '@midnight-ntwrk/midnight-js-contracts';
import { Contract, ledger, pureCircuits } from '../src/managed/sourceseal/contract/index.js';
import { witnesses, toHex, type SourceSealPrivateState } from '../src/witnesses.ts';
import { batchIdOf } from '../src/simulator.ts';
import { DEPLOYMENT_FILE, PREVIEW, ZK_ASSETS_DIR, loadOrCreateSecrets } from './config.ts';
import { createProviders, createWallet } from './wallet.ts';

type Step = { circuit: string; txId: string; blockHeight?: string | number; note?: string };
type Record_ = {
  network: 'preview';
  deployedAt?: string;
  contractAddress?: string;
  deployTxId?: string;
  deployBlockHeight?: string | number;
  wallet?: string;
  proofServer?: string;
  steps: Step[];
  finalLedger?: Record<string, unknown>;
};

const load = (): Record_ =>
  fs.existsSync(DEPLOYMENT_FILE) ? JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, 'utf8')) : { network: 'preview', steps: [] };
const save = (r: Record_) => {
  fs.mkdirSync(path.dirname(DEPLOYMENT_FILE), { recursive: true });
  fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify(r, null, 2) + '\n');
};

const secrets = loadOrCreateSecrets();
const derive = (label: string): Uint8Array =>
  crypto.createHash('sha256').update(Buffer.from(secrets.masterSeed)).update(`sourceseal:${label}`).digest();

// Deterministic demo identities derived from the burner seed so a re-run reproduces the same actors.
const regulatorSk = derive('regulator');
const supplierSk = derive('supplier');
const LOT_A = 'LOT-PREVIEW-0001';
const LOT_B = 'LOT-PREVIEW-0002';
const batchesState = (): SourceSealPrivateState['batches'] => ({
  [toHex(batchIdOf(LOT_A))]: { report: { excursionMinutes: 12n, defectBps: 20n }, salt: derive(`salt:${LOT_A}`) },
  [toHex(batchIdOf(LOT_B))]: { report: { excursionMinutes: 4n, defectBps: 35n }, salt: derive(`salt:${LOT_B}`) },
});

const CC: any = CompiledContract;
const compiled = CC.make('SourceSeal', Contract).pipe(
  CC.withWitnesses(witnesses),
  CC.withCompiledFileAssets(ZK_ASSETS_DIR),
);

const rec = load();
rec.proofServer = PREVIEW.provingServerUrl;
console.log(`proof server: ${PREVIEW.provingServerUrl}`);

const wallet = await createWallet();
try {
  rec.wallet = wallet.unshieldedAddress;
  console.log('wallet:', wallet.unshieldedAddress);
  await wallet.waitForSync();
  await wallet.saveSnapshot();
  const bal = await wallet.getBalances();
  console.log(`synced. tNIGHT=${bal.night} tDUST=${bal.dust}`);
  if (bal.night === 0n && bal.dust === 0n) throw new Error(`wallet has no funds: fund ${wallet.unshieldedAddress} at ${PREVIEW.faucetUrl}`);
  const dust = await wallet.ensureDust();
  console.log(`DUST ready: ${dust.dust} ${dust.regTxId ? `(registration tx ${dust.regTxId})` : ''}`);
  await wallet.saveSnapshot();

  const mk = (storeName: string) => createProviders<SourceSealPrivateState>(wallet, storeName);
  const regProviders = mk('sourceseal-regulator');
  const supProviders = mk('sourceseal-supplier');

  // 1) deploy -------------------------------------------------------------
  let regulator: any;
  if (!rec.contractAddress) {
    console.log('1/6 deploying SourceSeal (policy: excursion ≤ 30 min, defects ≤ 50 bps)…');
    regulator = await deployContract(regProviders as any, {
      compiledContract: compiled as any,
      args: [30n, 50n],
      privateStateId: 'regulator',
      initialPrivateState: { regulatorSecretKey: regulatorSk, batches: {} },
    } as any);
    rec.contractAddress = regulator.deployTxData.public.contractAddress;
    rec.deployTxId = regulator.deployTxData.public.txId;
    rec.deployBlockHeight = String(regulator.deployTxData.public.blockHeight ?? '');
    rec.deployedAt = new Date().toISOString();
    save(rec);
    console.log('   DEPLOYED', rec.contractAddress, 'tx', rec.deployTxId);
  } else {
    console.log('1/6 already deployed:', rec.contractAddress);
    regulator = await findDeployedContract(regProviders as any, {
      contractAddress: rec.contractAddress,
      compiledContract: compiled as any,
      privateStateId: 'regulator',
      initialPrivateState: { regulatorSecretKey: regulatorSk, batches: {} },
    } as any);
  }
  const address = rec.contractAddress!;
  const supplier: any = await findDeployedContract(supProviders as any, {
    contractAddress: address,
    compiledContract: compiled as any,
    privateStateId: 'supplier',
    initialPrivateState: { supplierSecretKey: supplierSk, batches: batchesState() },
  } as any);

  const readLedger = async () => {
    const read = await (regProviders.publicDataProvider as any).queryContractState(address);
    if (!read) throw new Error('contract state not found on indexer');
    return ledger(read.contractState.deserialize({ v9: ContractState }).data);
  };
  const record = (circuit: string, tx: any, note?: string) => {
    rec.steps.push({ circuit, txId: tx?.public?.txId, blockHeight: String(tx?.public?.blockHeight ?? ''), note });
    save(rec);
    console.log(`   ✔ ${circuit} tx ${tx?.public?.txId} block ${tx?.public?.blockHeight}`);
  };

  // 2) regulator approves the supplier (commitment only) -------------------
  let l = await readLedger();
  if (l.supplierCount < 1n) {
    console.log('2/6 regulator: approveSupplier(commitment)…');
    record('approveSupplier', await regulator.callTx.approveSupplier(pureCircuits.supplierCommitment(supplierSk)), 'opaque supplier commitment only');
  } else console.log('2/6 supplier already approved');

  // 3) supplier certifies batch A (ZK: membership + policy) -----------------
  l = await readLedger();
  if (!l.certificates.member(batchIdOf(LOT_A))) {
    console.log(`3/6 supplier: certifyBatch(${LOT_A})…`);
    record('certifyBatch', await supplier.callTx.certifyBatch(batchIdOf(LOT_A)), LOT_A);
  } else console.log('3/6 batch A already certified');

  // 4) selective disclosure of batch A's QA report -------------------------
  l = await readLedger();
  if (!l.disclosedReports.member(batchIdOf(LOT_A))) {
    console.log(`4/6 supplier: discloseBatchReport(${LOT_A})…`);
    record('discloseBatchReport', await supplier.callTx.discloseBatchReport(batchIdOf(LOT_A)), LOT_A);
  } else console.log('4/6 batch A report already disclosed');

  // 5) certify batch B ------------------------------------------------------
  l = await readLedger();
  if (!l.certificates.member(batchIdOf(LOT_B))) {
    console.log(`5/6 supplier: certifyBatch(${LOT_B})…`);
    record('certifyBatch', await supplier.callTx.certifyBatch(batchIdOf(LOT_B)), LOT_B);
  } else console.log('5/6 batch B already certified');

  // 6) regulator recalls batch B -------------------------------------------
  l = await readLedger();
  if (l.certificates.member(batchIdOf(LOT_B)) && l.certificates.lookup(batchIdOf(LOT_B)).status === 0) {
    console.log(`6/6 regulator: recallBatch(${LOT_B})…`);
    record('recallBatch', await regulator.callTx.recallBatch(batchIdOf(LOT_B)), LOT_B);
  } else console.log('6/6 batch B already recalled');

  // final public state straight from the Preview indexer --------------------
  l = await readLedger();
  rec.finalLedger = {
    regulatorKeyHash: toHex(l.regulator),
    policy: { maxExcursionMinutes: String(l.maxExcursionMinutes), maxDefectBps: String(l.maxDefectBps), version: String(l.policyVersion) },
    supplierCount: String(l.supplierCount),
    certifiedCount: String(l.certifiedCount),
    certificates: [...l.certificates].map(([id, c]) => ({
      batch: new TextDecoder().decode(id).replace(/\0+$/, ''),
      qaCommitment: toHex(c.qaCommitment),
      ownerTag: toHex(c.ownerTag),
      policyVersion: String(c.policyVersion),
      status: c.status === 0 ? 'active' : 'recalled',
    })),
    disclosedReports: [...l.disclosedReports].map(([id, r]) => ({
      batch: new TextDecoder().decode(id).replace(/\0+$/, ''),
      excursionMinutes: String(r.excursionMinutes),
      defectBps: String(r.defectBps),
    })),
  };
  save(rec);
  console.log('\n=== DONE. Saved', DEPLOYMENT_FILE, '===');
  console.log(JSON.stringify(rec.finalLedger, null, 2));
} finally {
  await wallet.close();
}
process.exit(0);
