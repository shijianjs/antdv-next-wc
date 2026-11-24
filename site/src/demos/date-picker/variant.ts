import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const variants = ['outlined', 'filled', 'borderless', 'underlined'] as const

const code = `const variants = ['outlined', 'filled', 'borderless', 'underlined']
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  for (const variant of variants) {
    element.append(create('antdwc-flex', row => {
      row.gap = 'small'
      row.append(
        create('antdwc-date-picker', picker => {
          picker.placeholder = variant.charAt(0).toUpperCase() + variant.slice(1)
          picker.variant = variant
        }),
        create('antdwc-range-picker', picker => {
          const label = variant.charAt(0).toUpperCase() + variant.slice(1)
          picker.placeholder = [label + ' Start', label + ' End']
          picker.variant = variant
        }),
      )
    }))
  }
})`

/** All four input variants for single and range pickers. */
export const variantDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'variant',
  title: '形态变体',
  description: '`variant` 取 outlined / filled / borderless / underlined，每行同时展示单框与范围框。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    for (const variant of variants) {
      const label = variant.charAt(0).toUpperCase() + variant.slice(1)
      element.append(create('antdwc-flex', (row) => {
        row.gap = 'small'
        row.append(
          create('antdwc-date-picker', (picker) => {
            picker.placeholder = label
            picker.variant = variant
          }),
          create('antdwc-range-picker', (picker) => {
            picker.placeholder = [`${label} Start`, `${label} End`] as never
            picker.variant = variant
          }),
        )
      }))
    }
  }),
}
