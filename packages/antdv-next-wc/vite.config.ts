import {defineConfig} from 'vite';

/**
 * The library ships ESM with `preserveModules`, so every custom element stays
 * its own module: a host that only needs `antdwc-button` does not pull in the
 * table. `vue` and `antdv-next` are peer dependencies and must never be bundled
 * — two Vue runtimes break custom element re-rendering, and a bundled copy of
 * antdv-next duplicates its CSS-in-JS cache.
 */
export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: () => 'index.js',
      // Host layout defaults live in this stylesheet; the name is exported.
      cssFileName: 'antdwc',
    },
    rollupOptions: {
      external: (id) =>
        /^vue/.test(id) ||
        /^@antdv-next\/cssinjs(\/|$)/.test(id) ||
        // Keep the `?raw` reset stylesheet inline; the package itself stays external.
        (/^antdv-next(\/|$)/.test(id) && !id.includes('?raw')),
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
    target: 'es2022',
    minify: false,
  },
});
