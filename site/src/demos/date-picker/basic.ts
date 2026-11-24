import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stack} from './shared'
import './date-picker-demo.css'

const code = `const createPicker = (picker, value) => create('antdwc-date-picker', element => {
  if (picker) element.picker = picker
  if (value) element.value = window.dayjs(value)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    createPicker(null, '2026-11-25'),
    createPicker('week', '2026-11-25'),
    createPicker('month', '2026-11-25'),
    createPicker('quarter', '2026-11-25'),
    createPicker('year', '2026-11-25'),
  )
})`

/** One picker per picker mode. */
export const basicDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'basic',
  title: '基本',
  description: '`picker` 依次取 date / week / month / quarter / year，五者共用同一份日期值。',
  code,
  render: () => {
    const modes = [undefined, 'week', 'month', 'quarter', 'year'] as const
    return stack(
      ...modes.map(mode => create('antdwc-date-picker', (element) => {
        element.value = day('2026-11-25')
        if (mode) element.picker = mode
      })),
    )
  },
}
