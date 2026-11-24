import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, drawer, paragraphs, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Basic Drawer'
  element.placement = 'right'
  element.closable = false
  element.getContainer = false
  element.rootStyle = { position: 'absolute' }
  element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
})

return create('div', frame => {
  frame.className = 'drawer-demo-frame'
  frame.append(
    create('span', label => { label.textContent = 'Render in this' }),
    create('div', row => {
      row.className = 'drawer-demo-frame-actions'
      row.append(create('antdwc-button', button => {
        button.type = 'primary'
        button.textContent = 'Open'
        button.addEventListener('click', () => { panel.open = true })
      }))
    }),
    panel,
  )
})`

/** getContainer=false keeps the drawer inside a local frame instead of the viewport. */
export const renderInCurrentDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'render-in-current',
  title: '渲染在当前 DOM',
  description: 'getContainer=false + rootStyle 绝对定位，抽屉在局部容器内展开，不覆盖整页。',
  code,
  render: () => {
    const state = stateLine('open=false')
    const panel = drawer('Basic Drawer', (element) => {
      element.placement = 'right'
      element.closable = false
      element.getContainer = false
      element.rootStyle = {position: 'absolute'}
      element.append(...paragraphs())
    })
    panel.addEventListener('antdwc-update-open', (event) => {
      state.textContent = `open=${(event as CustomEvent).detail}`
    })
    const trigger = actionButton('Open', () => {
      panel.open = true
      state.textContent = 'open=true'
    }, 'primary')
    const frame = create('div', (element) => {
      element.className = 'drawer-demo-frame'
      element.append(
        create('span', (label) => {
          label.textContent = 'Render in this'
        }),
        create('div', (row) => {
          row.className = 'drawer-demo-frame-actions'
          row.append(trigger)
        }),
        panel,
      )
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(frame, state)
    })
  },
}
