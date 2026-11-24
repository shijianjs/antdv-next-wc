import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, colorText, row, stack, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const make = (label, initial, valueFormat) => {
  const state = create('span', node => { node.textContent = 'value: ' + initial })
  const picker = create('antdwc-color-picker', element => {
    element.valueFormat = valueFormat
    element.value = initial
    element.addEventListener('antdwc-update-value', event => {
      element.value = event.detail
      state.textContent = 'value: ' + event.detail
    })
  })
  return create('antdwc-flex', column => {
    column.vertical = true
    column.gap = 'small'
    column.append(create('span', node => { node.textContent = label }), picker, state)
  })
}

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.wrap = true
  row.append(
    make('HEX String', '#1677ff', 'hex'),
    make('RGB String', 'rgb(22, 119, 255)', 'rgb'),
    make('HSB String', 'hsb(215, 91%, 100%)', 'hsb'),
  )
})`

/** valueFormat chooses the string shape returned through update-value. */
export const valueFormatColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'value-format',
  title: '颜色值格式',
  description: 'valueFormat=hex / rgb / hsb 决定输出字符串；三列各自显示当前 value。',
  code,
  render: () => {
    const make = (label: string, initial: string, valueFormat: 'hex' | 'rgb' | 'hsb') => {
      const state = stateLine(`value: ${initial}`)
      const picker = colorPicker((element) => {
        element.valueFormat = valueFormat
        element.value = initial
      })
      syncValue(picker, value => {
        state.textContent = `value: ${colorText(value)}`
      })
      return stack(create('span', (node) => {
        node.textContent = label
      }), picker, state)
    }
    return row(
      make('HEX String', '#1677ff', 'hex'),
      make('RGB String', 'rgb(22, 119, 255)', 'rgb'),
      make('HSB String', 'hsb(215, 91%, 100%)', 'hsb'),
    )
  },
}
