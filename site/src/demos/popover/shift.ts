import { create, slot } from '../../dom'
import { popover } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './popover-demo.css'

const code = `const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Scroll The Window')
})

const element = create('antdwc-popover', node => {
  node.open = true
})
element.append(slot('title', 'Title'), slot('content', 'Thanks for using antd. Have a nice day !'), trigger)

const track = create('div', node => {
  node.className = 'popover-demo-shift-track'
})
track.append(element)

const viewport = create('div', node => {
  node.className = 'popover-demo-shift'
})
viewport.append(track)
return viewport`

export const shiftPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'shift',
  title: '边缘自动偏移',
  description: '浮层贴着窄容器右边缘打开，autoAdjustOverflow 把它推回可视区。',
  code,
  render: () => {
    const trigger = create('antdwc-button', (button) => {
      button.type = 'primary'
      button.append('Scroll The Window')
    })
    const element = create('antdwc-popover', (node) => {
      node.open = true
    })
    element.append(slot('title', 'Title'), slot('content', 'Thanks for using antd. Have a nice day !'), trigger)
    const track = create('div', (node) => {
      node.className = 'popover-demo-shift-track'
    })
    track.append(element)
    const viewport = create('div', (node) => {
      node.className = 'popover-demo-shift'
    })
    viewport.append(track)
    return viewport
  },
}
