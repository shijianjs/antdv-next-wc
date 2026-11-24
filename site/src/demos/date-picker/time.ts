import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stateLine, stack} from './shared'
import './date-picker-demo.css'

const code = `const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'selected: null'
})

const single = create('antdwc-date-picker', element => {
  element.showTime = true
  element.value = window.dayjs('2026-11-25 12:08:23')
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'selected: ' + event.detail[1]
  })
})
const range = create('antdwc-range-picker', element => {
  element.showTime = {format: 'HH:mm'}
  element.format = 'YYYY-MM-DD HH:mm'
  element.value = [window.dayjs('2026-11-01 09:30'), window.dayjs('2026-11-25 18:00')]
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'selected: ' + event.detail[1].join(' ~ ')
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(single, range, state)
})`

/** Single and range pickers with time columns. */
export const timeDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'time',
  title: '日期时间选择',
  description: '`showTime` 打开时间列；范围选择器传入 `{format: "HH:mm"}` 并同步格式化输出。',
  code,
  render: () => {
    const state = stateLine('selected: null')
    const single = create('antdwc-date-picker', (element) => {
      element.showTime = true
      element.value = day('2026-11-25 12:08:23')
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `selected: ${(event as CustomEvent).detail[1]}`
      })
    })
    const range = create('antdwc-range-picker', (element) => {
      element.showTime = {format: 'HH:mm'} as never
      element.format = 'YYYY-MM-DD HH:mm'
      element.value = [day('2026-11-01 09:30'), day('2026-11-25 18:00')]
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `selected: ${(event as CustomEvent).detail[1].join(' ~ ')}`
      })
    })
    return stack(single, range, state)
  },
}
