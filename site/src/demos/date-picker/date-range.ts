import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stateLine, stack} from './shared'
import './date-picker-demo.css'

const code = `const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'value: 2019-09-03'
})
const picker = create('antdwc-date-picker', element => {
  element.value = window.dayjs('2019-09-03')
  element.minDate = window.dayjs('2019-08-01')
  element.maxDate = window.dayjs('2020-10-31')
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + (event.detail[1] || 'null')
  })
})

return create('div', element => {
  element.className = 'date-picker-demo-shell'
  element.append(picker, state)
})`

/** `minDate` / `maxDate` constrain the calendar. */
export const dateRangeDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'date-range',
  title: '日期范围',
  description: '`minDate` 与 `maxDate` 把可选日期限制在 2019-08-01 到 2020-10-31 之间。',
  code,
  render: () => {
    const state = stateLine('value: 2019-09-03')
    const picker = create('antdwc-date-picker', (element) => {
      element.value = day('2019-09-03')
      element.minDate = day('2019-08-01')
      element.maxDate = day('2020-10-31')
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${(event as CustomEvent).detail[1] || 'null'}`
      })
    })
    return create('div', (element) => {
      element.className = 'date-picker-demo-shell'
      element.append(picker, state)
    })
  },
}
