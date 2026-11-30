import { defineConfig } from 'vite';
import wasm from 'vite-plugin-wasm';
import { fileURLToPath } from 'node:url';

// The demo imports the compiled contract + simulator from ../contract/src.
// Pin the runtime to web/node_modules so the web app builds on its own (e.g. on Vercel).
const runtime = fileURLToPath(new URL('./node_modules/@midnight-ntwrk/compact-runtime', import.meta.url));

export default defineConfig({
  plugins: [wasm()],
  build: { target: 'esnext' },
  server: { port: 8787, fs: { allow: ['..'] } },
  resolve: { conditions: ['browser'], alias: { '@midnight-ntwrk/compact-runtime': runtime } },
});
