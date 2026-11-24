import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'
import './time-picker-demo.css'

const code = `const defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)

return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.wrap = true
  element.append(
    create('antdwc-time-picker', picker => {
      picker.defaultValue = defaultValue
      picker.size = 'large'
    }),
    create('antdwc-time-picker', picker => {
      picker.defaultValue = defaultValue
    }),
    create('antdwc-time-picker', picker => {
      picker.defaultValue = defaultValue
      picker.size = 'small'
    }),
  )
})`

/** Three sizes sharing one default value. */
export const sizeTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'size',
  title: '三种大小',
  description: '大型、默认（medium）和小型共用 `defaultValue`，高度分别为 40 / 32 / 24px。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.gap = 'middle'
    element.wrap = true
    const defaultValue = timeOf(12, 8, 23)
    element.append(
      create('antdwc-time-picker', (picker) => {
        picker.defaultValue = defaultValue
        picker.size = 'large'
      }),
      create('antdwc-time-picker', (picker) => {
        picker.defaultValue = defaultValue
      }),
      create('antdwc-time-picker', (picker) => {
        picker.defaultValue = defaultValue
        picker.size = 'small'
      }),
    )
  }),
}
