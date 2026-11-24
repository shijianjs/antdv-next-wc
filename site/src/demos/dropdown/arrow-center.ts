import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const placements = ['bottomLeft', 'bottom', 'bottomRight', 'topLeft', 'top', 'topRight']

const make = placement => create('antdwc-dropdown', element => {
  element.menu = {
    items: [
      { key: '1', label: '1st menu item' },
      { key: '2', label: '2nd menu item' },
      { key: '3', label: '3rd menu item' },
    ],
  }
  element.placement = placement
  element.arrow = { pointAtCenter: true }
  element.append(create('antdwc-button', button => {
    button.textContent = placement
  }))
})

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'medium'
  element.append(...placements.map(make))
})`

/** Arrow pointing at the center of the trigger. */
export const arrowCenterDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'arrow-center',
  title: '箭头指向中心',
  description: 'arrow={pointAtCenter:true}，六个方向箭头都指向触发元素中心。',
  code,
  render: () => {
    const placements = [
      'bottomLeft',
      'bottom',
      'bottomRight',
      'topLeft',
      'top',
      'topRight',
    ] as const
    const make = (placement: (typeof placements)[number]) =>
      create('antdwc-dropdown', (element) => {
        element.menu = {items: placementItems}
        element.placement = placement
        element.arrow = {pointAtCenter: true}
        element.append(triggerButton(placement))
      })
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'medium'
      element.append(...placements.map(make))
    })
  },
}
