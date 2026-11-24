import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './date-picker-demo.css'

const code = `const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'range: null'
})
const picker = create('antdwc-range-picker', element => {
  element.placeholder = ['Start Date', 'Till Now']
  element.allowEmpty = [false, true]
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'range: ' + (event.detail[1]?.join(' ~ ') || 'null')
  })
})

return create('div', element => {
  element.className = 'date-picker-demo-shell'
  element.append(picker, state)
})`

/** RangePicker with the end field allowed to stay empty. */
export const allowEmptyDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'allow-empty',
  title: '允许留空',
  description: '`allowEmpty=[false, true]` 允许结束日期留空，适合“至今”这类区间；占位文字也按起止分别设置。',
  code,
  render: () => {
    const state = stateLine('range: null')
    const picker = create('antdwc-range-picker', (element) => {
      element.placeholder = ['Start Date', 'Till Now'] as never
      element.allowEmpty = [false, true] as never
      element.addEventListener('antdwc-change', (event) => {
        const detail = (event as CustomEvent).detail as [unknown, string[]]
        state.textContent = `range: ${detail[1]?.join(' ~ ') || 'null'}`
      })
    })
    return create('div', (element) => {
      element.className = 'date-picker-demo-shell'
      element.append(picker, state)
    })
  },
}
