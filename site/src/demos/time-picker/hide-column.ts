import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'

const code = `const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.format = 'HH:mm'
})

return picker`

/** Format without seconds hides the seconds column. */
export const hideColumnTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'hide-column',
  title: '隐藏列',
  description: '浮层列由 `format` 推导：`format="HH:mm"` 只保留小时和分钟两列，秒列整个消失。',
  code,
  render: () => create('antdwc-time-picker', (element) => {
    element.defaultValue = timeOf(12, 8, 23)
    element.format = 'HH:mm'
  }),
}
