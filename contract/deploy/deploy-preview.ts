// SPDX-License-Identifier: Apache-2.0
//
// Deploys SourceSeal v2 to Midnight Preview and runs a REAL on-chain lifecycle with real ZK proofs:
//   deploy → approveSupplier ×2 (anonymity set ≥ 2) → approveAttestor
//   → certifyBatch(A)  [in-circuit ECDSA P-256 check of a data-logger attestation]
//   → discloseBatchReport(A) → certifyBatch(B) → recallBatch(B)
// Idempotent: progress is recorded in deployments/preview-v2.json and re-runs resume where they stopped.
//
// Needs: a funded burner wallet (npm run wallet:preview) and a local proof server
// (docker run -p 6300:6300 midnightntwrk/proof-server:9.0.2). certifyBatch has a ~229 MB prover key,
// so its proof takes noticeably longer than the other circuits.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { p256 } from '@noble/curves/nist.js';
import { CompiledContract } from '@midnight-ntwrk/compact-js';
import { ContractState } from '@midnight-ntwrk/compact-runtime';
import { deployContract, findDeployedContract, submitInsertVerifierKeyTx } from '@midnight-ntwrk/midnight-js-contracts';
import { NodeZkConfigProvider } from '@midnight-ntwrk/midnight-js-node-zk-config-provider';
import { CoreContract, LATER_CIRCUITS } from './core-contract.ts';
import { Contract, ledger, pureCircuits } from '../src/managed/sourceseal/contract/index.js';
import { witnesses, toHex, type SourceSealPrivateState } from '../src/witnesses.ts';
import { attestLot, batchRefOf, newAttestor, reportOf, attestorCommitment, type LotRecord } from '../src/attestor.ts';
import { DEPLOYMENT_FILE, PREVIEW, ZK_ASSETS_DIR, loadOrCreateSecrets } from './config.ts';
import { createProviders, createWallet } from './wallet.ts';

type Step = { circuit: string; txId: string; blockHeight?: string; note?: string };
type Rec = {
  network: 'preview';
  version: 2;
  deployedAt?: string;
  contractAddress?: string;
  deployTxId?: string;
  deployBlockHeight?: string;
  wallet?: string;
  proofServer?: string;
  steps: Step[];
  finalLedger?: Record<string, unknown>;
};

const load = (): Rec =>
  fs.existsSync(DEPLOYMENT_FILE) ? JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, 'utf8')) : { network: 'preview', version: 2, steps: [] };
const save = (r: Rec) => {
  fs.mkdirSync(path.dirname(DEPLOYMENT_FILE), { recursive: true });
  fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify(r, null, 2) + '\n');
};

const secrets = loadOrCreateSecrets();
const derive = (label: string): Uint8Array =>
  crypto.createHash('sha256').update(Buffer.from(secrets.masterSeed)).update(`sourceseal:v2:${label}`).digest();

// Deterministic demo identities derived from the burner seed, so a re-run reproduces the same actors.
const regulatorSk = derive('regulator');
const supplierSk = derive('supplier-1');
const secondSupplierSk = derive('supplier-2'); // approved so the anonymity set is 2; never transacts here
const loggerSk = derive('attestor-1');
if (!p256.utils.isValidSecretKey(loggerSk)) throw new Error('derived attestor key is not a valid P-256 scalar; change the label');
const logger = newAttestor('Preview data logger', loggerSk);

const LOT_A = 'LOT-PREVIEW-V2-0001';
const LOT_B = 'LOT-PREVIEW-V2-0002';
const VALID_DAYS = 180;

const rec = load();
const validUntil = BigInt(Math.floor(Date.parse(rec.deployedAt ?? new Date().toISOString()) / 1000) + VALID_DAYS * 86400);
const supplierCm = pureCircuits.supplierCommitment(supplierSk);
const lotRecord = (label: string, celsius: number[], defectBps: number): LotRecord => {
  const r = attestLot(logger, supplierCm, batchRefOf(label), reportOf(celsius, 60, defectBps), validUntil);
  return { ...r, salt: derive(`salt:${label}`) }; // deterministic salt so re-runs can disclose
};
const lots = (): SourceSealPrivateState['lots'] => ({
  [toHex(pureCircuits.lotHashOf(batchRefOf(LOT_A)))]: lotRecord(LOT_A, [4, 4.5, 5, 5.2, 4.8, 4.1, 3.9, 4.4, 5.5, 6, 5.1, 4.7], 20),
  [toHex(pureCircuits.lotHashOf(batchRefOf(LOT_B)))]: lotRecord(LOT_B, [5, 5, 5.5, 6, 6.2, 5.8, 5.1, 4.9, 4.4, 4.2, 4, 4.1], 35),
});

const CC: any = CompiledContract;
const compiled = CC.make('SourceSeal', Contract).pipe(CC.withWitnesses(witnesses), CC.withCompiledFileAssets(ZK_ASSETS_DIR));
// Deploy only the core circuits (block write budget), then insert the other verifier keys (see core-contract.ts).
const compiledCore = CC.make('SourceSeal', CoreContract).pipe(CC.withWitnesses(witnesses), CC.withCompiledFileAssets(ZK_ASSETS_DIR));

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

  const regProviders = createProviders<SourceSealPrivateState>(wallet, 'sourceseal-v2-regulator');
  const supProviders = createProviders<SourceSealPrivateState>(wallet, 'sourceseal-v2-supplier');
  const regState: SourceSealPrivateState = { regulatorSecretKey: regulatorSk, lots: {} };

  // 1) deploy: 2–8 °C, ≤ 30 min out of range, ≤ 50 bps defects, anonymity set ≥ 2
  if (!rec.contractAddress) {
    console.log('1/8 deploying SourceSeal v2 (core circuits)…');
    const deployed: any = await deployContract(regProviders as any, {
      compiledContract: compiledCore,
      args: [30n, 50n, 520n, 580n, 2n],
      privateStateId: 'regulator',
      initialPrivateState: regState,
    } as any);
    rec.contractAddress = deployed.deployTxData.public.contractAddress;
    rec.deployTxId = deployed.deployTxData.public.txId;
    rec.deployBlockHeight = String(deployed.deployTxData.public.blockHeight ?? '');
    rec.deployedAt = new Date().toISOString();
    save(rec);
    console.log('   DEPLOYED', rec.contractAddress, 'tx', rec.deployTxId);
  } else {
    console.log('1/8 already deployed:', rec.contractAddress);
  }
  {
    const zk = new NodeZkConfigProvider<string>(ZK_ASSETS_DIR);
    for (const circuit of LATER_CIRCUITS) {
      const read = await (regProviders.publicDataProvider as any).queryContractState(rec.contractAddress);
      const cs = read.contractState.deserialize({ v9: ContractState });
      if (cs.operation(circuit)?.verifierKey) continue;
      console.log(`   inserting verifier key: ${circuit}…`);
      const vk = await zk.getVerifierKey(circuit);
      const res: any = await submitInsertVerifierKeyTx(regProviders as any, compiled, rec.contractAddress, circuit as any, vk);
      rec.steps.push({ circuit: `insertVerifierKey(${circuit})`, txId: res?.public?.txId, blockHeight: String(res?.public?.blockHeight ?? ''), note: 'maintenance tx' });
      save(rec);
      console.log(`   ✔ insertVerifierKey(${circuit}) tx ${res?.public?.txId}`);
    }
  }
  const regulator: any = await findDeployedContract(regProviders as any, {
    contractAddress: rec.contractAddress, compiledContract: compiled, privateStateId: 'regulator',
  } as any);
  const address = rec.contractAddress!;
  const supplier: any = await findDeployedContract(supProviders as any, {
    contractAddress: address, compiledContract: compiled, privateStateId: 'supplier',
    initialPrivateState: { supplierSecretKey: supplierSk, lots: lots() },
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
  const lotKey = (label: string) => pureCircuits.lotHashOf(batchRefOf(label));

  let l = await readLedger();
  if (l.supplierCount < 1n) { console.log('2/8 approveSupplier(supplier 1)…'); record('approveSupplier', await regulator.callTx.approveSupplier(supplierCm), 'opaque commitment, supplier 1'); }
  l = await readLedger();
  if (l.supplierCount < 2n) { console.log('3/8 approveSupplier(supplier 2)…'); record('approveSupplier', await regulator.callTx.approveSupplier(pureCircuits.supplierCommitment(secondSupplierSk)), 'opaque commitment, supplier 2 (anonymity set = 2)'); }
  l = await readLedger();
  if (l.attestorCount < 1n) { console.log('4/8 approveAttestor(data logger)…'); record('approveAttestor', await regulator.callTx.approveAttestor(attestorCommitment(logger)), 'P-256 key commitment of the data logger'); }

  l = await readLedger();
  if (!l.certificates.member(lotKey(LOT_A))) { console.log(`5/8 certifyBatch(${LOT_A}) — in-circuit ECDSA check, large proof…`); record('certifyBatch', await supplier.callTx.certifyBatch(batchRefOf(LOT_A)), LOT_A); }
  l = await readLedger();
  if (!l.disclosedReports.member(lotKey(LOT_A))) { console.log(`6/8 discloseBatchReport(${LOT_A})…`); record('discloseBatchReport', await supplier.callTx.discloseBatchReport(batchRefOf(LOT_A)), LOT_A); }
  l = await readLedger();
  if (!l.certificates.member(lotKey(LOT_B))) { console.log(`7/8 certifyBatch(${LOT_B})…`); record('certifyBatch', await supplier.callTx.certifyBatch(batchRefOf(LOT_B)), LOT_B); }
  l = await readLedger();
  if (l.certificates.member(lotKey(LOT_B)) && l.certificates.lookup(lotKey(LOT_B)).status === 0) {
    console.log(`8/8 recallBatch(${LOT_B})…`);
    record('recallBatch', await regulator.callTx.recallBatch(batchRefOf(LOT_B)), LOT_B);
  }

  l = await readLedger();
  rec.finalLedger = {
    regulatorKeyHash: toHex(l.regulator),
    policy: { minTempDeci: String(l.minTempDeci), maxTempDeci: String(l.maxTempDeci), maxExcursionMinutes: String(l.maxExcursionMinutes), maxDefectBps: String(l.maxDefectBps), minSuppliers: String(l.minSuppliers), version: String(l.policyVersion) },
    epoch: String(l.epoch),
    supplierCount: String(l.supplierCount),
    attestorCount: String(l.attestorCount),
    certifiedCount: String(l.certifiedCount),
    certificates: [...l.certificates].map(([id, c]) => ({
      lotHash: toHex(id), qaCommitment: toHex(c.qaCommitment), ownerTag: toHex(c.ownerTag),
      policyVersion: String(c.policyVersion), epoch: String(c.epoch), validUntil: String(c.validUntil),
      status: c.status === 0 ? 'active' : 'recalled',
    })),
    disclosedLots: [...l.disclosedReports].map(([id]) => toHex(id)),
  };
  save(rec);
  console.log('\n=== DONE. Saved', DEPLOYMENT_FILE, '===');
} finally {
  await wallet.close();
}
process.exit(0);
