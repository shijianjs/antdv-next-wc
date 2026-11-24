import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './tree-select-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'stretch'
  for (const variant of ['borderless', 'filled', 'outlined', 'underlined']) {
    element.append(create('antdwc-tree-select', picker => {
      picker.variant = variant
      picker.placeholder = 'Please select'
      picker.style.width = '100%'
    }))
  }
})`

/** Four visual variants. */
export const variantTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'variant',
  title: '形态变体',
  description: '`variant` 依次演示 borderless / filled / outlined / underlined。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'middle'
    element.align = 'stretch'
    for (const variant of ['borderless', 'filled', 'outlined', 'underlined'] as const) {
      element.append(create('antdwc-tree-select', (picker) => {
        picker.variant = variant
        picker.placeholder = 'Please select'
        picker.style.width = '100%'
      }))
    }
  }),
}
