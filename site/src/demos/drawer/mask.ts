import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Drawer blur'
  element.placement = 'right'
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
})

const configs = [
  { title: 'Default blur', mask: true },
  { title: 'Dimmed mask', mask: { blur: false } },
  { title: 'No mask', mask: false },
]

const buttons = configs.map(config => create('antdwc-button', button => {
  button.textContent = config.title
  button.addEventListener('click', () => {
    panel.mask = config.mask
    panel.open = true
  })
}))

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(...buttons, panel)
})`

/** One drawer reused for blur, dimmed and mask-less modes. */
export const maskDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'mask',
  title: '遮罩',
  description: '同一抽屉切换 mask=true / { blur:false } / false，分别得到模糊、变暗与无遮罩。',
  code,
  render: () => {
    const state = stateLine('mask=blur')
    const panel = drawer('Drawer blur', (element) => {
      element.placement = 'right'
      element.append(...paragraphs())
    })
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail} mask=${state.dataset.mask ?? 'blur'}`
    })
    const configs: Array<{type: string; mask: boolean | {blur: boolean}; title: string}> = [
      {type: 'blur', mask: true, title: 'Default blur'},
      {type: 'dimmed', mask: {blur: false}, title: 'Dimmed mask'},
      {type: 'none', mask: false, title: 'No mask'},
    ]
    const buttons = configs.map(config =>
      actionButton(config.title, () => {
        panel.mask = config.mask
        panel.open = true
        state.dataset.mask = config.type
        state.textContent = `open=true mask=${config.type}`
      }),
    )
    const controls = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(...buttons)
    })
    return demoShell(controls, panel, state)
  },
}
