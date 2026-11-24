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
  element.append(create('antdwc-button', button => {
    button.textContent = label
  }))
})

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'medium'
  element.append(...placements.map(([placement, label]) => make(placement, label)))
})`

/** Six placements without an arrow. */
export const placementDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'placement',
  title: '弹出位置',
  description: '六个方向的浮层位置，arrow 保持默认关闭。',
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
        element.append(triggerButton(label))
      })
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'medium'
      element.append(...placements.map(([placement, label]) => make(placement, label)))
    })
  },
}
