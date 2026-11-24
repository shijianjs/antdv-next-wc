import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'

const code = `return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.wrap = true
  element.append(
    create('antdwc-time-picker', picker => {
      picker.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
      picker.append(slot('suffix', '☺'))
    }),
    create('antdwc-time-picker', picker => {
      picker.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
      picker.append(slot('prefix', '☺'))
    }),
    create('antdwc-time-range-picker', picker => {
      picker.defaultValue = [
        window.dayjs().hour(9).minute(30).second(0).millisecond(0),
        window.dayjs().hour(18).minute(0).second(0).millisecond(0),
      ]
      picker.append(slot('prefix', '☺'))
    }),
  )
})`

/** Named suffix/prefix slots replace the clock icon. */
export const suffixTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'suffix',
  title: '前后缀图标',
  description: '`suffix` 和 `prefix` 都是具名 slot：字符 `☺` 直接替换默认时钟图标，范围选择器也支持前缀。',
  code,
  render: () => {
    const defaultValue = timeOf(12, 8, 23)
    return create('antdwc-flex', (element) => {
      element.gap = 'middle'
      element.wrap = true
      element.append(
        create('antdwc-time-picker', (picker) => {
          picker.defaultValue = defaultValue
          picker.append(slot('suffix', '☺'))
        }),
        create('antdwc-time-picker', (picker) => {
          picker.defaultValue = defaultValue
          picker.append(slot('prefix', '☺'))
        }),
        create('antdwc-time-range-picker', (picker) => {
          picker.defaultValue = [timeOf(9, 30), timeOf(18, 0)]
          picker.append(slot('prefix', '☺'))
        }),
      )
    })
  },
}
