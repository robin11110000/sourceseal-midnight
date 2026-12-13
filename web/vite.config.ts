import { defineConfig } from 'vite';
import wasm from 'vite-plugin-wasm';
import { fileURLToPath } from 'node:url';

// The demo imports the compiled contract, simulator and attestor from ../contract/src.
// Pin their runtime dependencies to web/node_modules so the web app builds on its own (e.g. on Vercel,
// where only web/ is installed).
const dep = (name: string) => fileURLToPath(new URL(`./node_modules/${name}`, import.meta.url));

export default defineConfig({
  plugins: [wasm()],
  build: { target: 'esnext' },
  server: { port: 8787, fs: { allow: ['..'] } },
  resolve: {
    conditions: ['browser'],
    alias: {
      '@midnight-ntwrk/compact-runtime': dep('@midnight-ntwrk/compact-runtime'),
      '@noble/curves': dep('@noble/curves'),
    },
  },
});
