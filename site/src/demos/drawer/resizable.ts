import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { actionButton, demoShell, drawer, paragraphs, placementControls, stateLine } from './shared'
import './drawer-demo.css'

const code = `const sizeLine = create('span', node => { node.textContent = 'Current size: 256px' })

const panel = create('antdwc-drawer', element => {
  element.title = 'Resizable Drawer'
  element.placement = 'right'
  element.size = 256
  element.resizable = {
    onResize(size) {
      if (typeof size === 'number') {
        element.size = size
        sizeLine.textContent = 'Current size: ' + size + 'px'
      }
    },
  }
  element.append(create('p', paragraph => { paragraph.textContent = 'Drag the edge to resize' }), sizeLine)
})

const buttons = ['top', 'right', 'bottom', 'left'].map(placement =>
  create('antdwc-button', button => {
    button.textContent = placement
    button.type = placement === 'right' ? 'primary' : 'default'
    button.addEventListener('click', () => {
      panel.placement = placement
      panel.size = 256
      sizeLine.textContent = 'Current size: 256px'
    })
  }),
)

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Drawer'
  button.addEventListener('click', () => { panel.open = true })
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(...buttons, trigger, panel)
})`

/** Numeric size plus a resizable edge; the callback writes the live width back. */
export const resizableDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'resizable',
  title: '可调整大小',
  description: 'resizable.onResize 回传拖拽后的尺寸，抽屉与外部状态同步更新。',
  code,
  render: () => {
    const sizeLine = stateLine('Current size: 256px')
    const bodyLine = create('p', (element) => {
      element.textContent = 'Drag the edge to resize the drawer'
    })
    const panel = drawer('Resizable Drawer', (element) => {
      element.placement = 'right'
      element.size = 256
      element.resizable = {
        onResize: (size: number) => {
          if (typeof size !== 'number') return
          element.size = size
          sizeLine.textContent = `Current size: ${size}px`
          bodyLine.textContent = `Current size: ${size}px · drag the edge to resize`
        },
      }
      element.append(...paragraphs(), bodyLine)
    })
    panel.addEventListener('antdwc-update-open', (event) => {
      sizeLine.textContent = `open=${(event as CustomEvent).detail} · Current size: ${String(panel.size)}px`
    })
    const group = placementControls(panel, 'right', () => {
      panel.size = 256
      sizeLine.textContent = 'Current size: 256px'
    })
    const trigger = actionButton('Open Drawer', () => {
      panel.open = true
    }, 'primary')
    const controls = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(group, trigger)
    })
    return demoShell(controls, sizeLine, panel)
  },
}
