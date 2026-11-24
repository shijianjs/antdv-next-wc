import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const placements = [
  ['bottomLeft', 'Bottom left'],
  ['bottom', 'Bottom'],
  ['bottomRight', 'Bottom right'],
  ['topLeft', 'Top left'],
  ['top', 'Top'],
  ['topRight', 'Top right'],
]

const make = (placement, label) => create('antdwc-dropdown', element => {
  element.menu = {
    items: [
      { key: '1', label: '1st menu item' },
      { key: '2', label: '2nd menu item' },
      { key: '3', label: '3rd menu item' },
    ],
  }
  element.placement = placement
  element.arrow = true
  element.append(create('antdwc-button', button => {
    button.textContent = label
  }))
})

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'medium'
  element.append(...placements.map(([placement, label]) => make(placement, label)))
})`

/** Six placements with an arrow. */
export const arrowDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'arrow',
  title: '箭头',
  description: 'arrow=true，六个方向各一枚带箭头浮层。',
  code,
  render: () => {
    const placements = [
      ['bottomLeft', 'Bottom left'],
      ['bottom', 'Bottom'],
      ['bottomRight', 'Bottom right'],
      ['topLeft', 'Top left'],
      ['top', 'Top'],
      ['topRight', 'Top right'],
    ] as const
    const make = (placement: (typeof placements)[number][0], label: string) =>
      create('antdwc-dropdown', (element) => {
        element.menu = {items: placementItems}
        element.placement = placement
        element.arrow = true
        element.append(triggerButton(label))
      })
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'medium'
      element.append(...placements.map(([placement, label]) => make(placement, label)))
    })
  },
}
