import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `let timer = 0
const panel = create('antdwc-drawer', element => {
  element.title = 'Loading Drawer'
  element.closable = true
  element.destroyOnHidden = true
  element.placement = 'right'
  element.loading = true
})

function startLoading() {
  panel.loading = true
  panel.open = true
  clearTimeout(timer)
  timer = setTimeout(() => { panel.loading = false }, 2000)
}

const reload = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Reload'
  button.addEventListener('click', startLoading)
})

panel.append(reload, create('p', paragraph => { paragraph.textContent = 'Some contents...' }))

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Drawer'
  button.addEventListener('click', startLoading)
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(trigger, panel)
})`

/** Loading state is held for two seconds, and the body can restart it. */
export const loadingDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'loading',
  title: '加载中',
  description: '打开后 loading 保持 2 秒；抽屉内 Reload 按钮重新进入加载态，destroyOnHidden 释放内容。',
  code,
  render: () => {
    const state = stateLine('loading=false')
    let timer = 0
    const panel = drawer('Loading Drawer', (element) => {
      element.closable = true
      element.destroyOnHidden = true
      element.loading = true
    })
    const startLoading = () => {
      panel.loading = true
      panel.open = true
      state.textContent = 'loading=true'
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        panel.loading = false
        state.textContent = 'loading=false'
      }, 2000)
    }
    const reload = actionButton('Reload', startLoading, 'primary')
    reload.style.marginBottom = '16px'
    panel.append(reload, ...paragraphs())
    panel.addEventListener('antdwc-update-open', (event) => {
      const open = Boolean((event as CustomEvent).detail)
      state.textContent = `open=${open} loading=${String(panel.loading)}`
    })
    const trigger = actionButton('Open Drawer', startLoading, 'primary')
    return demoShell(trigger, panel, state)
  },
}
