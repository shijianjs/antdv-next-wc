import { body, grid, placements, popover } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './popover-demo.css'

const code = `const placements = ['topLeft', 'top', 'topRight', 'leftTop', 'left', 'leftBottom', 'rightTop', 'right', 'rightBottom', 'bottomLeft', 'bottom', 'bottomRight']

const items = placements.map(placement => {
  const content = create('div')
  content.append(create('p', line => line.append('Content')), create('p', line => line.append('Content')))
  const trigger = create('antdwc-button', button => {
    button.className = 'popover-demo-button'
    button.append(placement)
  })
  const popover = create('antdwc-popover', element => {
    element.placement = placement
  })
  popover.append(slot('title', 'Title'), slot('content', content), trigger)
  return popover
})

return create('div', element => {
  element.className = 'popover-demo-grid'
  element.append(...items)
})`

export const placementPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'placement',
  title: '位置',
  description: '12 个方向一次铺开，按钮文字就是 placement。',
  code,
  render: () => grid(...placements.map((placement) => popover({
    label: placement,
    placement,
    content: body(),
  }))),
}
