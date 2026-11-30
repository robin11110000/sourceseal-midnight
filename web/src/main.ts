// SPDX-License-Identifier: Apache-2.0
import { handleApi } from './engine.ts';

declare global {
  interface Window { sourceseal: { handleApi: typeof handleApi } }
}

window.sourceseal = { handleApi };
await handleApi('/api/reset', {});
window.dispatchEvent(new Event('sourceseal-ready'));
