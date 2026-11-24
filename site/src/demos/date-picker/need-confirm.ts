import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {dateText, stateLine} from './shared'
import './date-picker-demo.css'

const code = `const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'value: null'
})
const picker = create('antdwc-date-picker', element => {
  element.needConfirm = true
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + (event.detail[1] || 'null')
  })
})

return create('div', element => {
  element.className = 'date-picker-demo-shell'
  element.append(picker, state)
})`

/** needConfirm forces an explicit OK click before committing. */
export const needConfirmDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'needConfirm',
  title: '确认按钮',
  description: '`needConfirm` 让选择始终等到确认按钮才提交，change 带上格式化后的日期字符串。',
  code,
  render: () => {
    const state = stateLine('value: null')
    const picker = create('antdwc-date-picker', (element) => {
      element.needConfirm = true
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${dateText((event as CustomEvent).detail[1])}`
      })
    })
    return create('div', (element) => {
      element.className = 'date-picker-demo-shell'
      element.append(picker, state)
    })
  },
}
