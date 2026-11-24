import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const placements = [
  ['topLeft', 'TL'],
  ['top', 'Top'],
  ['topRight', 'TR'],
  ['leftTop', 'LT'],
  ['left', 'Left'],
  ['leftBottom', 'LB'],
  ['rightTop', 'RT'],
  ['right', 'Right'],
  ['rightBottom', 'RB'],
  ['bottomLeft', 'BL'],
  ['bottom', 'Bottom'],
  ['bottomRight', 'BR'],
] as const

const code = `const placements = [
  ['topLeft', 'TL'], ['top', 'Top'], ['topRight', 'TR'],
  ['leftTop', 'LT'], ['left', 'Left'], ['leftBottom', 'LB'],
  ['rightTop', 'RT'], ['right', 'Right'], ['rightBottom', 'RB'],
  ['bottomLeft', 'BL'], ['bottom', 'Bottom'], ['bottomRight', 'BR'],
]
const grid = create('div', element => { element.className = 'tooltip-placement-grid' })
placements.forEach(([placement, label]) => {
  const cell = create('div', element => { element.className = 'tooltip-demo-cell' })
  cell.append(create('antdwc-tooltip', element => {
    element.placement = placement
    element.append(slot('title', 'prompt text'), create('antdwc-button', button => { button.append(label) }))
  }))
  grid.append(cell)
})
return grid`

export const placementTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'placement',
  title: '位置',
  description: '12 个 placement 方向排成 4×3 网格；悬停对应按钮即可看到气泡贴边方向。',
  code,
  render: () => {
    const grid = create('div', (element) => { element.className = 'tooltip-placement-grid' })
    for (const [placement, label] of placements) {
      const cell = create('div', (element) => { element.className = 'tooltip-demo-cell' })
      cell.append(create('antdwc-tooltip', (element) => {
        element.placement = placement
        element.append(slot('title', 'prompt text'), create('antdwc-button', (button) => { button.append(label) }))
      }))
      grid.append(cell)
    }
    return grid
  },
}
