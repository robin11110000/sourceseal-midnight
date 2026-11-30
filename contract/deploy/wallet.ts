// SPDX-License-Identifier: Apache-2.0
//
// Midnight Preview (Ledger 9) burner wallet + contract providers for SourceSeal.
// Wiring follows the public ThumbSeal / midnight example patterns (Apache-2.0).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { firstValueFrom, filter, timeout, tap } from 'rxjs';
import * as ledgerV9 from '@midnight-ntwrk/ledger-v9';
import { WalletSeeds } from '@midnight-ntwrk/wallet-sdk-hd';
import { WalletFacade, type FacadeState } from '@midnight-ntwrk/wallet-sdk-facade';
import { ShieldedWallet } from '@midnight-ntwrk/wallet-sdk-shielded';
import { createKeystore, PublicKey, UnshieldedWallet, type UnshieldedKeystore } from '@midnight-ntwrk/wallet-sdk-unshielded-wallet';
import { DustWallet } from '@midnight-ntwrk/wallet-sdk-dust-wallet';
import { NoOpTransactionHistoryStorage } from '@midnight-ntwrk/wallet-sdk-abstractions';
import { createLedger9MidnightProvider, createLedger9WalletProvider, type MidnightProviders } from '@midnight-ntwrk/midnight-js-types';
import { httpClientProofProvider } from '@midnight-ntwrk/midnight-js-http-client-proof-provider';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { levelPrivateStateProvider } from '@midnight-ntwrk/midnight-js-level-private-state-provider';
import { NodeZkConfigProvider } from '@midnight-ntwrk/midnight-js-node-zk-config-provider';
import { PREVIEW, ZK_ASSETS_DIR, loadOrCreateSecrets } from './config.ts';

export interface WalletHandle {
  facade: WalletFacade;
  keystore: UnshieldedKeystore;
  unshieldedAddress: string;
  shieldedSecretKeys: ledgerV9.ZswapSecretKeys;
  waitForSync: (ms?: number) => Promise<FacadeState>;
  getBalances: () => Promise<{ night: bigint; dust: bigint }>;
  ensureDust: () => Promise<{ dust: bigint; regTxId?: string }>;
  saveSnapshot: () => Promise<void>;
  close: () => Promise<void>;
}

export async function createWallet(): Promise<WalletHandle> {
  const secrets = loadOrCreateSecrets();
  const seeds = WalletSeeds.fromMasterSeed(secrets.masterSeed);
  const keystore = createKeystore({ kind: 'schnorr', secret: seeds.unshielded }, PREVIEW.networkId);
  const unshieldedPublicKey = PublicKey.fromKeyStore(keystore);
  const shieldedSecretKeys = ledgerV9.ZswapSecretKeys.fromSeed(seeds.shielded);

  const configuration = {
    networkId: PREVIEW.networkId,
    indexerClientConnection: { indexerHttpUrl: PREVIEW.indexerHttpUrl, indexerWsUrl: PREVIEW.indexerWsUrl },
    relayURL: new URL(PREVIEW.nodeWsUrl),
    provingServerUrl: new URL(PREVIEW.provingServerUrl),
    txHistoryStorage: new NoOpTransactionHistoryStorage(),
    costParameters: { additionalFeeOverhead: 300_000_000_000_000n, feeBlocksMargin: 5 },
  };

  // Resumable sync: the DUST wallet must scan every DUST event on the network (~1h), so we persist snapshots.
  const snapFile = path.join(os.homedir(), '.sourceseal', 'wallet-snapshot.json');
  let snap: { address?: string; shielded?: string; unshielded?: string; dust?: string } | null = null;
  try {
    const parsed = JSON.parse(fs.readFileSync(snapFile, 'utf8'));
    if (parsed.address === unshieldedPublicKey.address) snap = parsed;
  } catch { /* no snapshot yet */ }
  if (snap) console.log('[wallet] restoring snapshot');
  const refs: { shielded?: any; unshielded?: any; dust?: any } = {};

  const facade = await WalletFacade.init({
    configuration: configuration as any,
    shielded: (cfg) => {
      const api = ShieldedWallet(cfg as any);
      return (refs.shielded = snap?.shielded ? api.restore(snap.shielded) : api.startWithSeed(seeds.shielded));
    },
    unshielded: (cfg) => {
      const api = UnshieldedWallet(cfg as any);
      return (refs.unshielded = snap?.unshielded ? api.restore(snap.unshielded) : api.startWithPublicKey(unshieldedPublicKey));
    },
    dust: (cfg) => {
      const api = DustWallet(cfg as any);
      return (refs.dust = snap?.dust ? api.restore(snap.dust) : api.startWithSeed(seeds.dust, ledgerV9.LedgerParameters.initialParameters().dust));
    },
  });
  await facade.start(seeds);

  const saveSnapshot = async () => {
    try {
      const out: any = { address: unshieldedPublicKey.address, savedAt: new Date().toISOString() };
      for (const k of ['shielded', 'unshielded', 'dust'] as const) {
        if (typeof refs[k]?.serializeState === 'function') out[k] = await refs[k].serializeState();
      }
      fs.mkdirSync(path.dirname(snapFile), { recursive: true });
      fs.writeFileSync(snapFile, JSON.stringify(out), { mode: 0o600 });
    } catch (e) {
      console.warn('[wallet] snapshot skipped:', e instanceof Error ? e.message : e);
    }
  };

  let lastLog = 0;
  let lastSnap = Date.now();
  const waitForSync = (ms = 7_200_000) =>
    firstValueFrom(
      facade.state().pipe(
        tap((s) => {
          const now = Date.now();
          if (now - lastLog >= 15_000 || s.isSynced) {
            lastLog = now;
            const du = s.dust?.progress;
            console.log(`[sync] synced=${s.isSynced} dustIdx=${du?.appliedIndex ?? 0n}/${du?.highestRelevantWalletIndex ?? 0n}`);
          }
          if (now - lastSnap >= 60_000) { lastSnap = now; void saveSnapshot(); }
        }),
        filter((s) => s.isSynced),
        timeout(ms),
      ),
    );

  const getBalances = async () => {
    const s = await firstValueFrom(facade.state());
    const night = (s.unshielded.balances as Record<string, bigint>)[ledgerV9.nativeToken().raw] ?? 0n;
    return { night, dust: s.dust.balance(new Date()) };
  };

  const ensureDust = async () => {
    const state = await waitForSync();
    const cur = state.dust.balance(new Date());
    if (cur > 0n) return { dust: cur };
    const utxos = (state.unshielded.availableCoins as any[]).filter((u) => !u.meta?.registeredForDustGeneration);
    let regTxId: string | undefined;
    if (utxos.length > 0) {
      console.log(`[dust] registering ${utxos.length} NIGHT UTXO(s) for DUST generation…`);
      const recipe = await facade.registerNightUtxosForDustGeneration(utxos, keystore.getPublicKey(), keystore.signDataAsync);
      regTxId = String(await facade.submitTransaction(await facade.finalizeRecipe(recipe)));
    }
    const updated = await firstValueFrom(
      facade.state().pipe(filter((s) => s.dust.balance(new Date()) > 0n), timeout(300_000)),
    );
    return { dust: updated.dust.balance(new Date()), regTxId };
  };

  return {
    facade,
    keystore,
    unshieldedAddress: unshieldedPublicKey.address,
    shieldedSecretKeys,
    waitForSync,
    getBalances,
    ensureDust,
    saveSnapshot,
    close: async () => { await saveSnapshot(); await facade.stop(); },
  };
}

export function createProviders<PS>(wallet: WalletHandle, storeName: string): MidnightProviders<string, string, PS> {
  const secrets = loadOrCreateSecrets();
  const zkConfigProvider = new NodeZkConfigProvider<string>(ZK_ASSETS_DIR);
  const walletProvider = createLedger9WalletProvider({
    getCoinPublicKey: () => wallet.shieldedSecretKeys.coinPublicKey,
    getEncryptionPublicKey: () => wallet.shieldedSecretKeys.encryptionPublicKey,
    balanceTx: async (tx, ttl) => {
      const handle = wallet.facade.adoptTransaction(tx.serialize(), 'Unbound');
      const recipe = await wallet.facade.balanceUnboundTransaction(handle, { ttl: ttl ?? new Date(Date.now() + 30 * 60 * 1000) });
      const signed = await wallet.facade.signRecipe(recipe, wallet.keystore.signDataAsync);
      return (await wallet.facade.finalizeRecipe(signed)).serialize();
    },
  });
  const midnightProvider = createLedger9MidnightProvider(async (tx) =>
    wallet.facade.submitTransaction(wallet.facade.adoptTransaction(tx.serialize(), 'Finalized')),
  );
  return {
    privateStateProvider: levelPrivateStateProvider<string, PS>({
      privateStateStoreName: storeName,
      accountId: wallet.unshieldedAddress,
      privateStoragePasswordProvider: () => secrets.privateStatePassword,
    }),
    publicDataProvider: indexerPublicDataProvider({ queryURL: PREVIEW.indexerHttpUrl, subscriptionURL: PREVIEW.indexerWsUrl }),
    zkConfigProvider,
    proofProvider: httpClientProofProvider(PREVIEW.provingServerUrl, zkConfigProvider),
    walletProvider,
    midnightProvider,
    config: { networkId: PREVIEW.networkId, ttlSeconds: 1800 },
  } as unknown as MidnightProviders<string, string, PS>;
}
