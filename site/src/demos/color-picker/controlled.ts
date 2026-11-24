import type { DemoDefinition } from '../../docs/demo/types'
import type { ColorValueType } from 'antdv-next'
import { colorPicker, colorText, row, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `let color = '#1677ff'
const state = create('span', node => { node.textContent = 'value=' + color })

const first = create('antdwc-color-picker', picker => {
  picker.value = color
  picker.addEventListener('antdwc-update-value', event => {
    color = event.detail
    picker.value = color
    second.value = color
    state.textContent = 'value=' + color
  })
})

const second = create('antdwc-color-picker', picker => {
  picker.value = color
  picker.addEventListener('antdwc-update-value', event => {
    color = event.detail
    picker.value = color
    first.value = color
    state.textContent = 'value=' + color
  })
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(first, second, state)
})`

/** Two controlled pickers share one value in both directions. */
export const controlledColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'controlled',
  title: '受控模式',
  description: '两个 picker 共用 value，任一侧 update-value 都回写另一侧；对应上游 value + onChangeComplete 的受控行为。',
  code,
  render: () => {
    const state = stateLine('value=#1677ff')
    const first = colorPicker()
    const second = colorPicker()
    const apply = (next: ColorValueType, source: 'first' | 'second') => {
      first.value = next
      second.value = next
      state.textContent = `value=${colorText(next)} source=${source}`
    }
    first.value = '#1677ff'
    second.value = '#1677ff'
    syncValue(first, value => apply(value as ColorValueType, 'first'))
    syncValue(second, value => apply(value as ColorValueType, 'second'))
    return row(first, second, state)
  },
}
