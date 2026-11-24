import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'

const variants = ['outlined', 'filled', 'borderless', 'underlined'] as const

const code = `const variants = ['outlined', 'filled', 'borderless', 'underlined']

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 12
  for (const variant of variants) {
    element.append(create('antdwc-flex', row => {
      row.gap = 8
      row.append(
        create('antdwc-time-picker', picker => {
          picker.variant = variant
          picker.placeholder = 'Outlined'
        }),
        create('antdwc-time-range-picker', picker => {
          picker.variant = variant
          picker.placeholder = ['Outlined Start', 'Outlined End']
        }),
      )
    }))
  }
})`

/** Four container variants for single and range pickers. */
export const variantTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'variant',
  title: '形态变体',
  description:
    '四种 `variant` 并排：`outlined` 描边、`filled` 填充、`borderless` 无边框、`underlined` 仅下划线；单选和范围选择器保持同形。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 12
    for (const variant of variants) {
      element.append(
        create('antdwc-flex', (row) => {
          row.gap = 8
          row.wrap = true
          row.append(
            create('antdwc-time-picker', (picker) => {
              picker.variant = variant
              picker.placeholder = variant
            }),
            create('antdwc-time-range-picker', (picker) => {
              picker.variant = variant
              picker.placeholder = [`${variant} start`, `${variant} end`]
            }),
          )
        }),
      )
    }
  }),
}
