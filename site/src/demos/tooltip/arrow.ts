import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const placements = [
  ['topLeft', 'TL'], ['top', 'Top'], ['topRight', 'TR'],
  ['leftTop', 'LT'], ['left', 'Left'], ['leftBottom', 'LB'],
  ['rightTop', 'RT'], ['right', 'Right'], ['rightBottom', 'RB'],
  ['bottomLeft', 'BL'], ['bottom', 'Bottom'], ['bottomRight', 'BR'],
] as const

const code = `const placements = [
  ['topLeft', 'TL'], ['top', 'Top'], ['topRight', 'TR'],
  ['leftTop', 'LT'], ['left', 'Left'], ['leftBottom', 'LB'],
  ['rightTop', 'RT'], ['right', 'Right'], ['rightBottom', 'RB'],
  ['bottomLeft', 'BL'], ['bottom', 'Bottom'], ['bottomRight', 'BR'],
]
const mode = create('antdwc-segmented', element => {
  element.options = ['Show', 'Hide', 'Center']
  element.value = 'Show'
})
const grid = create('div', element => { element.className = 'tooltip-placement-grid' })
const tooltips = []
placements.forEach(([placement, label]) => {
  const cell = create('div', element => { element.className = 'tooltip-demo-cell' })
  const tooltip = create('antdwc-tooltip', element => {
    element.placement = placement
    element.arrow = true
    element.append(slot('title', 'prompt text'), create('antdwc-button', button => { button.append(label) }))
  })
  tooltips.push(tooltip)
  cell.append(tooltip)
  grid.append(cell)
})
mode.addEventListener('antdwc-update-value', event => {
  const value = event.detail
  tooltips.forEach(tooltip => {
    tooltip.arrow = value === 'Center' ? { pointAtCenter: true } : value === 'Show'
  })
})
const stack = create('div', element => { element.className = 'tooltip-colorful-stage' })
stack.append(mode, grid)
return stack`

export const arrowTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'arrow',
  title: '箭头',
  description: 'Segmented 切换 Show / Hide / Center，统一改写 12 个 Tooltip 的 arrow prop。',
  code,
  render: () => {
    const mode = create('antdwc-segmented', (element) => {
      element.options = ['Show', 'Hide', 'Center']
      element.value = 'Show'
    })
    const grid = create('div', (element) => { element.className = 'tooltip-placement-grid' })
    const tooltips: Array<{arrow?: boolean | {pointAtCenter?: boolean}}> = []
    for (const [placement, label] of placements) {
      const cell = create('div', (element) => { element.className = 'tooltip-demo-cell' })
      const tooltip = create('antdwc-tooltip', (element) => {
        element.placement = placement
        element.arrow = true
        element.append(slot('title', 'prompt text'), create('antdwc-button', (button) => { button.append(label) }))
      })
      tooltips.push(tooltip)
      cell.append(tooltip)
      grid.append(cell)
    }
    mode.addEventListener('antdwc-update-value', (event) => {
      const value = (event as CustomEvent).detail as string
      for (const tooltip of tooltips) {
        tooltip.arrow = value === 'Center' ? {pointAtCenter: true} : value === 'Show'
      }
    })
    const stack = create('div', (element) => { element.className = 'tooltip-colorful-stage' })
    stack.append(mode, grid)
    return stack
  },
}
