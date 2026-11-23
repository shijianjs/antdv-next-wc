import {defineConfig} from 'vite';

const librarySource = new URL('../packages/antdv-next-wc/src/index.ts', import.meta.url).pathname;

export default defineConfig(({command}) => ({
  base: process.env.DEMO_BASE ?? (command === 'build' ? '/antdv-next-wc/demo/' : '/'),
  define: {
    // Vue's esm-bundler build expects these flags from the bundler.
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  resolve: {
    alias: [{find: /^antdv-next-wc$/, replacement: librarySource}],
  },
  build: {
    outDir: '../docs/build/demo',
    emptyOutDir: true,
  },
}));
