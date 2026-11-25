import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, resolve} from 'node:path';

import {defineConfig, type Plugin} from 'vite';

const require = createRequire(import.meta.url);
const antdvNextRoot = dirname(require.resolve('antdv-next/package.json'));

/**
 * Rollup `preserveModules` turns a `?raw` / `?inline` CSS import into a copied
 * module under `dist/node_modules`, which npm never packs. Inline both
 * stylesheets as string literals instead, before Rollup sees the imports.
 */
function inlineAntdStyles(): Plugin {
  return {
    name: 'inline-antd-styles',
    enforce: 'pre',
    transform(_code, id) {
      if (!id.replaceAll('\\', '/').endsWith('/src/core/styles.ts')) return null;
      const read = (file: string) => JSON.stringify(readFileSync(resolve(antdvNextRoot, file), 'utf8'));
      return {
        code: `export const antdCss = ${read('dist/antd.css')};\nexport const resetCss = ${read('dist/reset.css')};\n`,
        map: null,
      };
    },
  };
}

/**
 * The library ships ESM with `preserveModules`, so every custom element stays
 * its own module: a host that only needs `antdwc-button` does not pull in the
 * table. `vue` and `antdv-next` are peer dependencies and must never be bundled
 * — two Vue runtimes break custom element re-rendering, and a bundled copy of
 * antdv-next duplicates its CSS-in-JS cache.
 */
export default defineConfig({
  plugins: [inlineAntdStyles()],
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
        /^antdv-next(\/|$)/.test(id),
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
