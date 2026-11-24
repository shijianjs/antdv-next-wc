import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stateLine, stack} from './shared'
import './date-picker-demo.css'

const code = `const presets = [
  {label: 'Yesterday', value: window.dayjs().add(-1, 'day')},
  {label: 'Last Week', value: window.dayjs().add(-7, 'day')},
  {label: 'Last Month', value: window.dayjs().add(-1, 'month')},
]
const rangePresets = [
  {label: 'Last 7 Days', value: [window.dayjs().add(-7, 'day'), window.dayjs()]},
  {label: 'Last 14 Days', value: [window.dayjs().add(-14, 'day'), window.dayjs()]},
  {label: 'Last 30 Days', value: [window.dayjs().add(-30, 'day'), window.dayjs()]},
  {label: 'Last 90 Days', value: [window.dayjs().add(-90, 'day'), window.dayjs()]},
]

const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'change: none'
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    create('antdwc-date-picker', picker => {
      picker.presets = presets
      picker.addEventListener('antdwc-change', event => { state.textContent = 'change: ' + (event.detail[1] || 'null') })
    }),
    create('antdwc-range-picker', picker => {
      picker.presets = rangePresets
      picker.addEventListener('antdwc-change', event => { state.textContent = 'change: ' + (event.detail[1]?.join(' ~ ') || 'null') })
    }),
    create('antdwc-range-picker', picker => {
      picker.presets = [
        {label: 'Now ~ EOD', value: () => [window.dayjs(), window.dayjs().endOf('day')]},
        ...rangePresets,
      ]
      picker.showTime = true
      picker.format = 'YYYY/MM/DD HH:mm:ss'
      picker.addEventListener('antdwc-change', event => { state.textContent = 'change: ' + (event.detail[1]?.join(' ~ ') || 'null') })
    }),
    state,
  )
})`

/** Preset shortcuts on single and range pickers, including a function value. */
export const presetRangesDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'preset-ranges',
  title: '预设范围',
  description: '`presets` 提供快捷日期或区间；最后一项用函数返回 `[now, endOf(day)]`，并带 showTime。',
  code,
  render: () => {
    const state = stateLine('change: none')
    const datePresets = [
      {label: 'Yesterday', value: day('2026-11-24')},
      {label: 'Last Week', value: day('2026-11-18')},
      {label: 'Last Month', value: day('2026-10-25')},
    ]
    const rangePresets = [
      {label: 'Last 7 Days', value: [day('2026-11-18'), day('2026-11-25')]},
      {label: 'Last 14 Days', value: [day('2026-11-11'), day('2026-11-25')]},
      {label: 'Last 30 Days', value: [day('2026-10-26'), day('2026-11-25')]},
      {label: 'Last 90 Days', value: [day('2026-08-27'), day('2026-11-25')]},
    ]
    const single = create('antdwc-date-picker', (element) => {
      element.presets = datePresets as never
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `change: ${(event as CustomEvent).detail[1] || 'null'}`
      })
    })
    const range = create('antdwc-range-picker', (element) => {
      element.presets = rangePresets as never
      element.addEventListener('antdwc-change', (event) => {
        const dateStrings = (event as CustomEvent).detail[1] as string[]
        state.textContent = `change: ${dateStrings?.join(' ~ ') || 'null'}`
      })
    })
    const timeRange = create('antdwc-range-picker', (element) => {
      element.presets = [
        {label: 'Now ~ EOD', value: () => [day('2026-11-25'), day('2026-11-25')]},
        ...rangePresets,
      ] as never
      element.showTime = true
      element.format = 'YYYY/MM/DD HH:mm:ss'
      element.addEventListener('antdwc-change', (event) => {
        const dateStrings = (event as CustomEvent).detail[1] as string[]
        state.textContent = `change: ${dateStrings?.join(' ~ ') || 'null'}`
      })
    })
    return stack(single, range, timeRange, state)
  },
}
