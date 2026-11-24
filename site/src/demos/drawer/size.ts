import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, extraActions, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Default Drawer'
  element.placement = 'right'
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  element.append(slot('extra', create('antdwc-flex', row => {
    row.gap = 'small'
    row.append(
      create('antdwc-button', button => {
        button.textContent = 'Cancel'
        button.addEventListener('click', () => { element.open = false })
      }),
      create('antdwc-button', button => {
        button.type = 'primary'
        button.textContent = 'OK'
        button.addEventListener('click', () => { element.open = false })
      }),
    )
  })))
})

const openWith = size => {
  panel.size = size
  panel.title = size + ' Drawer'
  panel.open = true
}

const defaults = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Default Size (378px)'
  button.addEventListener('click', () => openWith('default'))
})

const large = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Large Size (736px)'
  button.addEventListener('click', () => openWith('large'))
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(defaults, large, panel)
})`

/** Two preset sizes share one drawer; title and extra actions follow the size. */
export const sizeDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'size',
  title: '预设尺寸',
  description: 'default 378px / large 736px 共用同一抽屉；extra 的 Cancel、OK 均可关闭。',
  code,
  render: () => {
    const state = stateLine('size=default')
    const panel = drawer('Default Drawer', (element) => {
      element.placement = 'right'
      element.append(...paragraphs())
    })
    const close = () => {
      panel.open = false
      state.textContent = 'open=false'
    }
    panel.append(extraActions(close))
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail} size=${String(panel.size)}`
    })
    const openWith = (size: 'default' | 'large') => {
      panel.size = size
      panel.title = `${size} Drawer`
      panel.open = true
      state.textContent = `open=true size=${size}`
    }
    const defaults = actionButton('Open Default Size (378px)', () => openWith('default'), 'primary')
    const large = actionButton('Open Large Size (736px)', () => openWith('large'), 'primary')
    const controls = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(defaults, large)
    })
    return demoShell(controls, panel, state)
  },
}
