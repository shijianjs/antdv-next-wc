import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {dateText, rangeText, row, stack, stateLine} from './shared'
import './date-picker-demo.css'

const code = `const singleState = create('span', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'value: 2026-02-12'
})
const single = create('antdwc-date-picker', element => {
  element.value = '2026-02-12'
  element.valueFormat = 'YYYY-MM-DD'
  element.format = 'YYYY-MM-DD'
  element.allowClear = true
  element.addEventListener('antdwc-change', event => {
    element.value = event.detail[0]
    singleState.textContent = 'value: ' + (event.detail[0] ?? 'null')
  })
})

const rangeState = create('span', element => {
  element.className = 'date-picker-demo-state'
  element.textContent = 'value: 2026-02-01 ~ 2026-02-12'
})
const range = create('antdwc-range-picker', element => {
  element.value = ['2026-02-01', '2026-02-12']
  element.valueFormat = 'YYYY-MM-DD'
  element.format = 'YYYY-MM-DD'
  element.allowClear = true
  element.addEventListener('antdwc-change', event => {
    element.value = event.detail[0]
    rangeState.textContent = 'value: ' + (event.detail[0] ? event.detail[0].join(' ~ ') : 'null')
  })
})

return create('div', element => {
  element.className = 'date-picker-demo-shell'
  element.append(
    create('antdwc-flex', line => { line.gap = 'small'; line.align = 'center'; line.append(single, singleState) }),
    create('antdwc-flex', line => { line.gap = 'small'; line.align = 'center'; line.append(range, rangeState) }),
  )
})`

/** `valueFormat` turns the value into plain strings. */
export const valueFormatDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'value-format',
  title: '值格式',
  description: '`valueFormat="YYYY-MM-DD"` 让 `value` 直接使用字符串，change 的第一项也是字符串。',
  code,
  render: () => {
    const singleState = stateLine('value: 2026-02-12')
    const single = create('antdwc-date-picker', (element) => {
      element.value = '2026-02-12'
      element.valueFormat = 'YYYY-MM-DD'
      element.format = 'YYYY-MM-DD'
      element.allowClear = true
      element.addEventListener('antdwc-change', (event) => {
        const detail = (event as CustomEvent).detail as [string | null, string]
        element.value = detail[0] as never
        singleState.textContent = `value: ${dateText(detail[0])}`
      })
    })
    const rangeState = stateLine('value: 2026-02-01 ~ 2026-02-12')
    const range = create('antdwc-range-picker', (element) => {
      element.value = ['2026-02-01', '2026-02-12'] as never
      element.valueFormat = 'YYYY-MM-DD'
      element.format = 'YYYY-MM-DD'
      element.allowClear = true
      element.addEventListener('antdwc-change', (event) => {
        const detail = (event as CustomEvent).detail as [string[] | null, string[]]
        element.value = detail[0] as never
        rangeState.textContent = `value: ${rangeText(detail[0])}`
      })
    })
    return create('div', (element) => {
      element.className = 'date-picker-demo-shell'
      element.append(row(single, singleState), row(range, rangeState))
    })
  },
}
