import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, timeText, timeOf} from './shared'
import './time-picker-demo.css'

const code = `const picker = create('antdwc-time-picker', element => {
  element.value = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

const state = create('div', element => {
  element.className = 'time-picker-demo-state'
  element.textContent = 'value: 12:08:23'
})

picker.addEventListener('antdwc-update-value', event => {
  state.textContent = 'value: ' + event.detail.format('HH:mm:ss')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(picker, state)
})`

/** Controlled dayjs value. */
export const valueTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'value',
  title: '受控组件',
  description: '`value` 绑定 dayjs 对象；`antdwc-update-value` 回写同一个属性，状态行显示格式化后的值。',
  code,
  render: () => {
    const state = stateLine('value: 12:08:23')
    const picker = create('antdwc-time-picker', (element) => {
      element.value = timeOf(12, 8, 23)
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
        state.textContent = `value: ${timeText((event as CustomEvent).detail)}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(picker, state)
    })
  },
}
