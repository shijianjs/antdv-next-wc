import 'antdv-next/dist/reset.css'
// The site aliases the package to its source entry, so import the host defaults
// explicitly instead of relying on the package-side import surviving the alias.
import '../../packages/antdv-next-wc/src/antdwc.css'
import { antdwcTheme, configureAntdwc, registerAntdwc } from 'antdv-next-wc'

registerAntdwc()

import './app.css'
import { installDemoGlobals } from './docs/demo/globals'
import { DocsApp } from './docs/docs-app'
import { applyPageTheme, readStoredDark } from './docs/shell/theme'

installDemoGlobals()

// Element construction reads the global config once, so theme must be applied
// before the shell creates any antdwc-* tag.
const dark = readStoredDark()
applyPageTheme(dark)
configureAntdwc({
  theme: {
    ...(dark ? {algorithm: antdwcTheme.darkAlgorithm} : {}),
    components: {
      Menu: {
        groupTitleFontSize: 12,
        groupTitleColor: dark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.45)',
      },
    },
  },
})

const root = document.getElementById('root')
if (!root) throw new Error('missing #root')
new DocsApp().start(root)
