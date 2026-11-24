import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, timeOf} from './shared'
import './time-picker-demo.css'

const code = `const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.needConfirm = true
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + (event.detail?.[1] ?? 'none')
  })
})

const state = create('div', element => {
  element.className = 'time-picker-demo-state'
  element.textContent = 'value: 12:08:23'
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(picker, state)
})`

/** Always requires the OK button. */
export const needConfirmTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'need-confirm',
  title: '选择确认',
  description: '`needConfirm` 让面板始终保留确认按钮：点 OK 之前不会提交，`change` 也不会触发。',
  code,
  render: () => {
    const state = stateLine('value: 12:08:23')
    const picker = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
      element.needConfirm = true
      element.addEventListener('antdwc-change', (event) => {
        const detail = (event as CustomEvent<[unknown, string]>).detail
        state.textContent = `value: ${detail?.[1] ?? 'none'}`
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
