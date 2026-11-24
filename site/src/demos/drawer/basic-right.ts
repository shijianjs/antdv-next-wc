import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Basic Drawer'
  element.closable = { 'aria-label': 'Close Button' }
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  element.addEventListener('antdwc-update-open', event => {
    element.open = event.detail
  })
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open'
  button.addEventListener('click', () => { panel.open = true })
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(trigger, panel)
})`

/** Basic right-side drawer, opened from a primary button. */
export const basicRightDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'basic-right',
  title: '基础抽屉',
  description: '按钮打开右侧抽屉，close 与 update-open 事件回写 open；点击遮罩或关闭按钮收起。',
  code,
  render: () => {
    const state = stateLine('open=false')
    const panel = drawer('Basic Drawer', (element) => {
      element.closable = {'aria-label': 'Close Button'}
      element.append(...paragraphs())
    })
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail}`
    })
    const trigger = actionButton('Open', () => {
      panel.open = true
      state.textContent = 'open=true'
    }, 'primary')
    return demoShell(trigger, panel, state)
  },
}
