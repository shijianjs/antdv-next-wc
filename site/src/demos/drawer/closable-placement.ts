import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Drawer Closable Placement'
  element.placement = 'right'
  element.closable = { placement: 'end' }
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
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

/** closable placement=end moves the close button to the header's right edge. */
export const closablePlacementDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'closable-placement',
  title: '关闭按钮位置',
  description: 'closable={ placement:"end" } 把关闭按钮移到右上角，默认为 start。',
  code,
  render: () => {
    const state = stateLine('open=false')
    const panel = drawer('Drawer Closable Placement', (element) => {
      element.closable = {placement: 'end'}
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
