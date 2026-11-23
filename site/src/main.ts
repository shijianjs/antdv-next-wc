import 'antdv-next/dist/reset.css';
import {antdwcTheme, configureAntdwc, registerAntdwc} from 'antdv-next-wc';

registerAntdwc();

import './app.css';
import {DocsApp} from './docs/docs-app';
import {applyPageTheme, readStoredDark} from './docs/shell/theme';

// Element construction reads the global config once, so theme must be applied
// before the shell creates any antdwc-* tag.
const dark = readStoredDark();
applyPageTheme(dark);
configureAntdwc({theme: dark ? {algorithm: antdwcTheme.darkAlgorithm} : {}});

const root = document.getElementById('root');
if (!root) throw new Error('missing #root');
new DocsApp().start(root);
