import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, extraActions, paragraphs, placementControls, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Drawer with extra actions'
  element.size = 500
  element.closable = true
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

const buttons = ['top', 'right', 'bottom', 'left'].map(placement =>
  create('antdwc-button', button => {
    button.textContent = placement
    button.type = placement === 'right' ? 'primary' : 'default'
    button.addEventListener('click', () => { panel.placement = placement })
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

/** Extra slot holds the recommended Cancel / OK pair in the drawer header. */
export const extraDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'extra',
  title: '额外操作',
  description: 'extra 插槽放 Cancel / OK，点击即关闭；placement 由四个按钮控制。',
  code,
  render: () => {
    const state = stateLine('open=false placement=right')
    const panel = drawer('Drawer with extra actions', (element) => {
      element.size = 500
      element.append(...paragraphs())
    })
    const close = () => {
      panel.open = false
      state.textContent = 'open=false'
    }
    panel.append(extraActions(close))
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail} placement=${panel.placement}`
    })
    const group = placementControls(panel, 'right', (placement) => {
      state.textContent = `open=false placement=${placement}`
    })
    const trigger = actionButton('Open', () => {
      panel.open = true
      state.textContent = `open=true placement=${panel.placement}`
    }, 'primary')
    const controls = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(group, trigger)
    })
    return demoShell(controls, panel, state)
  },
}
