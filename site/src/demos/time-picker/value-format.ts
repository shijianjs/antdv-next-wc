import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './time-picker-demo.css'

const code = `const single = create('antdwc-time-picker', element => {
  element.value = '12:08:23'
  element.valueFormat = 'HH:mm:ss'
  element.format = 'HH:mm:ss'
  element.allowClear = true
})
const singleState = create('span', element => { element.textContent = 'value: 12:08:23' })
single.addEventListener('antdwc-update-value', event => {
  singleState.textContent = 'value: ' + (event.detail ?? 'null')
})

const range = create('antdwc-time-range-picker', element => {
  element.value = ['09:30:00', '18:00:00']
  element.valueFormat = 'HH:mm:ss'
  element.format = 'HH:mm:ss'
  element.allowClear = true
})
const rangeState = create('span', element => { element.textContent = 'value: 09:30:00 ~ 18:00:00' })
range.addEventListener('antdwc-update-value', event => {
  rangeState.textContent = 'value: ' + (event.detail ? event.detail.join(' ~ ') : 'null')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(
    create('antdwc-flex', row => { row.gap = 'middle'; row.align = 'center'; row.append(single, singleState) }),
    create('antdwc-flex', row => { row.gap = 'middle'; row.align = 'center'; row.append(range, rangeState) }),
  )
})`

/** String values through `valueFormat`. */
export const valueFormatTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'value-format',
  title: '值格式化',
  description:
    '`valueFormat="HH:mm:ss"` 时 `value` 直接使用字符串；单选和范围选择器分别回写字符串与二元数组。',
  code,
  render: () => {
    const single = create('antdwc-time-picker', (element) => {
      element.value = '12:08:23'
      element.valueFormat = 'HH:mm:ss'
      element.format = 'HH:mm:ss'
      element.allowClear = true
    })
    const singleState = create('span', (element) => { element.textContent = 'value: 12:08:23' })
    single.addEventListener('antdwc-update-value', (event) => {
      singleState.textContent = `value: ${(event as CustomEvent).detail ?? 'null'}`
    })
    const range = create('antdwc-time-range-picker', (element) => {
      element.value = ['09:30:00', '18:00:00']
      element.valueFormat = 'HH:mm:ss'
      element.format = 'HH:mm:ss'
      element.allowClear = true
    })
    const rangeState = create('span', (element) => { element.textContent = 'value: 09:30:00 ~ 18:00:00' })
    range.addEventListener('antdwc-update-value', (event) => {
      const value = (event as CustomEvent<string[] | null>).detail
      rangeState.textContent = `value: ${value ? value.join(' ~ ') : 'null'}`
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(
        create('antdwc-flex', (row) => {
          row.gap = 'middle'
          row.align = 'center'
          row.append(single, singleState)
        }),
        create('antdwc-flex', (row) => {
          row.gap = 'middle'
          row.align = 'center'
          row.append(range, rangeState)
        }),
      )
    })
  },
}
