// SPDX-License-Identifier: Apache-2.0
// Prints the burner wallet's address (to fund at the Preview faucet) and its balances. Never prints secrets.
import { createWallet } from './wallet.ts';
import { PREVIEW, loadOrCreateSecrets } from './config.ts';

const secrets = loadOrCreateSecrets();
console.log(`Secrets file (keep private, outside the repo): ${secrets.path}`);
const wallet = await createWallet();
try {
  console.log('\nUnshielded address (fund this):\n  ' + wallet.unshieldedAddress);
  console.log(`Faucet: ${PREVIEW.faucetUrl}\n`);
  await wallet.waitForSync(600_000);
  const b = await wallet.getBalances();
  console.log(`tNIGHT: ${b.night}   tDUST: ${b.dust}`);
} finally {
  await wallet.close();
}
process.exit(0);
