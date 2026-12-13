// SPDX-License-Identifier: Apache-2.0
import { handleApi } from './engine.ts';
import { readLive, verifyLive, deployment } from './chain.ts';

declare global {
  interface Window {
    sourceseal: {
      handleApi: typeof handleApi;
      readLive: typeof readLive;
      verifyLive: typeof verifyLive;
      deployment: typeof deployment;
    };
  }
}

window.sourceseal = { handleApi, readLive, verifyLive, deployment };
await handleApi('/api/reset', {});
window.dispatchEvent(new Event('sourceseal-ready'));
