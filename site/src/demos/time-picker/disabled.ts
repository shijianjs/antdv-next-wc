import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'

const code = `const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.disabled = true
})

return picker`

/** Disabled single picker. */
export const disabledTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'disabled',
  title: '禁用',
  description: '`disabled` 置位后输入框不可聚焦，浮层不会打开。',
  code,
  render: () => create('antdwc-time-picker', (element) => {
    element.defaultValue = timeOf(12, 8, 23)
    element.disabled = true
  }),
}
