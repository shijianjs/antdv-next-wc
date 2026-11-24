import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, timeOf} from './shared'
import './time-picker-demo.css'

const code = `const picker = create('antdwc-time-picker')

const state = create('div', element => {
  element.className = 'time-picker-demo-state'
  element.textContent = 'value: none'
})

picker.addEventListener('antdwc-change', event => {
  state.textContent = 'value: ' + (event.detail?.[1] ?? 'none')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(picker, state)
})`

/** Basic picker plus a value readout. */
export const basicTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'basic',
  title: '基本',
  description: '点击后从浮层选择时间；`antdwc-change` 的 detail 是 `[dayjs, "HH:mm:ss"]`，示例读取第二个值。',
  code,
  render: () => {
    const state = stateLine('value: none')
    const picker = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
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
