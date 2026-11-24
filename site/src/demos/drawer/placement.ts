import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, placementControls, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Basic Drawer'
  element.placement = 'left'
  element.closable = false
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
})

const buttons = ['top', 'right', 'bottom', 'left'].map(placement =>
  create('antdwc-button', button => {
    button.textContent = placement
    button.type = placement === 'left' ? 'primary' : 'default'
    button.addEventListener('click', () => {
      panel.placement = placement
      for (const item of buttons) {
        item.type = item.textContent === placement ? 'primary' : 'default'
      }
    })
  }),
)

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open'
  button.addEventListener('click', () => { panel.open = true })
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(...buttons, trigger, panel)
})`

/** Placement switches through four explicit buttons. */
export const placementDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'placement',
  title: '自定义位置',
  description: 'top / right / bottom / left 四个按钮直接改 placement，抽屉从对应边缘滑出。',
  code,
  render: () => {
    const state = stateLine('placement=left')
    const panel = drawer('Basic Drawer', (element) => {
      element.placement = 'left'
      element.closable = false
      element.append(...paragraphs())
    })
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail} placement=${panel.placement}`
    })
    const group = placementControls(panel, 'left', (placement) => {
      state.textContent = `open=false placement=${placement}`
    })
    const trigger = actionButton('Open', () => {
      panel.open = true
      state.textContent = `open=true placement=${panel.placement}`
    }, 'primary')
    return demoShell(group, trigger, panel, state)
  },
}
