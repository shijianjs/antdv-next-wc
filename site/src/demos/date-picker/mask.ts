import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine, stack} from './shared'
import './date-picker-demo.css'

const code = `const state = create('div', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'value: null'
})

const make = format => create('antdwc-date-picker', element => {
  element.format = {format, type: 'mask'}
  element.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + event.detail[1]
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(make('YYYY-MM-DD'), make('YYYY-MM-DD HH:mm:ss'), state)
})`

/** Masked input keeps the typed segments aligned. */
export const maskDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'mask',
  title: '掩码输入',
  description: '`format` 使用 `{format, type: "mask"}`，输入框按段填写并在失焦时对齐到最后合法日期。',
  code,
  render: () => {
    const state = stateLine('value: null')
    const make = (format: string) => create('antdwc-date-picker', (element) => {
      element.format = {format, type: 'mask'} as never
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${(event as CustomEvent).detail[1]}`
      })
    })
    return stack(make('YYYY-MM-DD'), make('YYYY-MM-DD HH:mm:ss'), state)
  },
}
