import {defineConfig} from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['test/**/*.test.ts'],
    setupFiles: ['test/setup.ts'],
    // antdv-next is a large ESM graph; a cold import in jsdom can exceed the
    // default 10s hook budget on the first run.
    hookTimeout: 60_000,
    testTimeout: 30_000,
  },
});
