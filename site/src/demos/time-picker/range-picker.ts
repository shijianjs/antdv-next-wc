import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, timeText, timeOf} from './shared'
import './time-picker-demo.css'

const code = `const single = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
})
const singleState = create('div', element => {
  element.className = 'time-picker-demo-state'
  element.textContent = 'single: 12:08:23'
})
single.addEventListener('antdwc-change', event => {
  singleState.textContent = 'single: ' + (event.detail?.[1] ?? 'none')
})

const range = create('antdwc-time-range-picker', element => {
  element.defaultValue = [
    window.dayjs().hour(9).minute(30).second(0).millisecond(0),
    window.dayjs().hour(18).minute(0).second(0).millisecond(0),
  ]
})
const rangeState = create('div', element => {
  element.className = 'time-picker-demo-state'
  element.textContent = 'range: 09:30:00 ~ 18:00:00'
})
range.addEventListener('antdwc-change', event => {
  const value = event.detail?.[0]
  rangeState.textContent = 'range: ' + (value
    ? value[0].format('HH:mm:ss') + ' ~ ' + value[1].format('HH:mm:ss')
    : 'null')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(single, singleState, range, rangeState)
})`

/** Single and range pickers. */
export const rangePickerTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'range-picker',
  title: '范围选择',
  description: '`antdwc-time-range-picker` 值是两个 dayjs 的元组；`change` 的 detail 为 `[values, ["09:30:00","18:00:00"]]`。',
  code,
  render: () => {
    const single = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
    })
    const singleState = stateLine('single: 12:08:23')
    single.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent<[unknown, string]>).detail
      singleState.textContent = `single: ${detail?.[1] ?? 'none'}`
    })
    const range = create('antdwc-time-range-picker', (element) => {
      element.defaultValue = [timeOf(9, 30), timeOf(18, 0)]
    })
    const rangeState = stateLine('range: 09:30:00 ~ 18:00:00')
    range.addEventListener('antdwc-change', (event) => {
      const value = (event as CustomEvent<[Array<{format: (token: string) => string}> | null]>).detail?.[0]
      rangeState.textContent = value
        ? `range: ${timeText(value[0])} ~ ${timeText(value[1])}`
        : 'range: null'
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(single, singleState, range, rangeState)
    })
  },
}
