import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stack} from './shared'
import './date-picker-demo.css'

const code = `const fixed = window.dayjs('2015-06-06')
const rangeValue = [fixed, fixed]
const partialValue = [window.dayjs('2019-09-03'), window.dayjs('2019-11-22')]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    create('antdwc-date-picker', picker => { picker.value = fixed; picker.disabled = true }),
    create('antdwc-date-picker', picker => { picker.value = fixed; picker.picker = 'month'; picker.disabled = true }),
    create('antdwc-range-picker', picker => { picker.value = rangeValue; picker.disabled = true }),
    create('antdwc-range-picker', picker => { picker.value = partialValue; picker.disabled = [false, true] }),
    create('antdwc-date-picker', picker => {
      picker.value = window.dayjs('2019-09-03')
      picker.minDate = window.dayjs('2019-06-01')
      picker.maxDate = window.dayjs('2020-06-30')
    }),
  )
})`

/** Disabled single, month, range and half-disabled range. */
export const disabledDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'disabled',
  title: '禁用',
  description: '单框、月份、范围整体禁用，以及 `disabled=[false, true]` 的半个范围框；最后一个是 min/max 边界。',
  code,
  render: () => {
    const fixed = day('2015-06-06')
    const partial = [day('2019-09-03'), day('2019-11-22')]
    return stack(
      create('antdwc-date-picker', (element) => {
        element.value = fixed
        element.disabled = true
      }),
      create('antdwc-date-picker', (element) => {
        element.value = fixed
        element.picker = 'month'
        element.disabled = true
      }),
      create('antdwc-range-picker', (element) => {
        element.value = [fixed, fixed]
        element.disabled = true
      }),
      create('antdwc-range-picker', (element) => {
        element.value = partial as never
        element.disabled = [false, true] as never
      }),
      create('antdwc-date-picker', (element) => {
        element.value = day('2019-09-03')
        element.minDate = day('2019-06-01')
        element.maxDate = day('2020-06-30')
      }),
    )
  },
}
