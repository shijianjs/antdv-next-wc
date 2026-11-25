/**
 * Upstream antd CSS is inlined into the library at build time. The `?inline`
 * imports keep the styles visible to TypeScript and editors; the Vite plugin in
 * `vite.config.ts` replaces this module with string constants before Rollup,
 * so the published package has no dependency on antdv-next's raw CSS files.
 */
import antdCssSource from 'antdv-next/dist/antd.css?inline';
import resetCssSource from 'antdv-next/dist/reset.css?inline';

export const antdCss: string = antdCssSource;
export const resetCss: string = resetCssSource;
