import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 60_000,
    coverage: {
      provider: 'v8',
      include: ['src/*.ts', 'src/managed/sourceseal/contract/index.js'],
      reporter: ['text', 'json-summary'],
      reportsDirectory: '../docs/coverage',
    },
  },
});
