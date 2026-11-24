import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 8
  element.align = 'flex-start'
  element.append(
    create('antdwc-time-picker', picker => { picker.status = 'error' }),
    create('antdwc-time-picker', picker => { picker.status = 'warning' }),
    create('antdwc-time-range-picker', picker => { picker.status = 'error' }),
    create('antdwc-time-range-picker', picker => { picker.status = 'warning' }),
  )
})`

/** Error and warning borders on both pickers. */
export const statusTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'status',
  title: '校验状态',
  description: '`status="error"` 红框、`status="warning"` 橙框；单选框和范围框各展示一组。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 8
    element.align = 'flex-start'
    element.append(
      create('antdwc-time-picker', (picker) => { picker.status = 'error' }),
      create('antdwc-time-picker', (picker) => { picker.status = 'warning' }),
      create('antdwc-time-range-picker', (picker) => { picker.status = 'error' }),
      create('antdwc-time-range-picker', (picker) => { picker.status = 'warning' }),
    )
  }),
}
