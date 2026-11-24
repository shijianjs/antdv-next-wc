import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'

const code = `const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.format = 'HH:mm:ss'
  element.hourStep = 1
  element.minuteStep = 15
  element.secondStep = 10
})

return picker`

/** Stepped hour/minute/second options. */
export const intervalOptionsTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'interval-options',
  title: '步长选项',
  description: '`minuteStep=15` 只列 00/15/30/45，`secondStep=10` 只列 0/10/…/50；小时仍是 1 步长。',
  code,
  render: () => create('antdwc-time-picker', (element) => {
    element.defaultValue = timeOf(12, 8, 23)
    element.format = 'HH:mm:ss'
    element.hourStep = 1
    element.minuteStep = 15
    element.secondStep = 10
  }),
}
