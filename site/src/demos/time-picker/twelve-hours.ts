import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'

const code = `return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.wrap = true
  element.append(
    create('antdwc-time-picker', picker => {
      picker.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
      picker.use12Hours = true
    }),
    create('antdwc-time-picker', picker => {
      picker.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
      picker.use12Hours = true
      picker.format = 'h:mm:ss A'
    }),
    create('antdwc-time-picker', picker => {
      picker.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
      picker.use12Hours = true
      picker.format = 'h:mm a'
    }),
  )
})`

/** 12-hour clock with three formats. */
export const twelveHoursTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: '12hours',
  title: '12 小时制',
  description: '`use12Hours` 打开上下午列；三种 `format` 分别展示默认、带秒和只到分钟的形式。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.gap = 'middle'
    element.wrap = true
    const defaultValue = timeOf(12, 8, 23)
    element.append(
      create('antdwc-time-picker', (picker) => {
        picker.defaultValue = defaultValue
        picker.use12Hours = true
      }),
      create('antdwc-time-picker', (picker) => {
        picker.defaultValue = defaultValue
        picker.use12Hours = true
        picker.format = 'h:mm:ss A'
      }),
      create('antdwc-time-picker', (picker) => {
        picker.defaultValue = defaultValue
        picker.use12Hours = true
        picker.format = 'h:mm a'
      }),
    )
  }),
}
