import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stack} from './shared'
import './date-picker-demo.css'

const code = `const range = (picker, showTime) => create('antdwc-range-picker', element => {
  if (picker) element.picker = picker
  if (showTime) element.showTime = true
  element.value = [window.dayjs('2026-11-01'), window.dayjs('2026-11-25')]
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    range(null, false),
    range(null, true),
    range('week', false),
    range('month', false),
    range('quarter', false),
    range('year', false),
  )
})`

/** RangePicker in every picker mode. */
export const rangePickerDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'range-picker',
  title: '范围选择器',
  description: '`antdwc-range-picker` 覆盖 date / week / month / quarter / year，并带一个 showTime 版本。',
  code,
  render: () => {
    const modes = [undefined, undefined, 'week', 'month', 'quarter', 'year'] as const
    return stack(
      ...modes.map((mode, index) => create('antdwc-range-picker', (element) => {
        element.value = [day('2026-11-01'), day('2026-11-25')]
        if (mode) element.picker = mode
        if (index === 1) element.showTime = true
      })),
    )
  },
}
