import { create } from '../../dom'
import { body, grid, placements, popover } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './popover-demo.css'

function arrowValue(value: string): boolean | { pointAtCenter: boolean } {
  if (value === 'Hide') return false
  if (value === 'Center') return { pointAtCenter: true }
  return true
}

const code = `const placements = ['topLeft', 'top', 'topRight', 'leftTop', 'left', 'leftBottom', 'rightTop', 'right', 'rightBottom', 'bottomLeft', 'bottom', 'bottomRight']
const popovers = []
const items = placements.map(placement => {
  const content = create('div')
  content.append(create('p', line => line.append('Content')), create('p', line => line.append('Content')))
  const trigger = create('antdwc-button', button => {
    button.className = 'popover-demo-button'
    button.append(placement)
  })
  const element = create('antdwc-popover', node => {
    node.placement = placement
    node.arrow = true
  })
  element.append(slot('title', 'Title'), slot('content', content), trigger)
  popovers.push(element)
  return element
})
const segmented = create('antdwc-segmented', element => {
  element.options = ['Show', 'Hide', 'Center']
  element.value = 'Show'
})
segmented.addEventListener('antdwc-update-value', event => {
  const value = event.detail === 'Hide' ? false : event.detail === 'Center' ? { pointAtCenter: true } : true
  for (const item of popovers) item.arrow = value
})
const wrapper = create('div', element => {
  element.className = 'popover-demo-arrow'
})
wrapper.append(segmented, create('div', element => {
  element.className = 'popover-demo-grid'
  element.append(...items)
}))
return wrapper`

export const arrowPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'arrow',
  title: '箭头',
  description: 'Segmented 控制 true / false / pointAtCenter 三种箭头形态。',
  code,
  render: () => {
    const items = placements.map((placement) => popover({
      label: placement,
      placement,
      content: body(),
      arrow: true,
    }))
    const segmented = create('antdwc-segmented', (element) => {
      element.options = ['Show', 'Hide', 'Center']
      element.value = 'Show'
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const value = arrowValue((event as CustomEvent).detail as string)
      for (const item of items) {
        (item as HTMLElement & { arrow: boolean | { pointAtCenter: boolean } }).arrow = value
      }
    })
    const wrapper = create('div', (element) => {
      element.className = 'popover-demo-arrow'
    })
    wrapper.append(segmented, grid(...items))
    return wrapper
  },
}
