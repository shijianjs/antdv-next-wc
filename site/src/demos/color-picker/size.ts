import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, row, stack } from './shared'
import './color-picker-demo.css'

const code = `const options = [
  ['small', false],
  ['default', false],
  ['large', false],
  ['small', true],
  ['default', true],
  ['large', true],
]

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.wrap = true
  for (const [size, showText] of options) {
    row.append(create('antdwc-flex', column => {
      column.vertical = true
      column.gap = 'small'
      column.append(create('antdwc-color-picker', picker => {
        picker.value = '#1677ff'
        picker.size = size
        picker.showText = showText
      }))
    }))
  }
})`

/** Trigger sizes small / default / large, with and without text. */
export const sizeColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'size',
  title: '触发器尺寸',
  description: 'small / 默认 / large 三档尺寸，右侧一列同时打开 showText。',
  code,
  render: () => row(
    stack(...[
      ['small', false],
      [undefined, false],
      ['large', false],
    ].map(([size, showText]) => colorPicker((element) => {
      element.value = '#1677ff'
      if (size) element.size = size as 'small' | 'large'
      element.showText = showText as boolean
    }))),
    stack(...[
      ['small', true],
      [undefined, true],
      ['large', true],
    ].map(([size, showText]) => colorPicker((element) => {
      element.value = '#1677ff'
      if (size) element.size = size as 'small' | 'large'
      element.showText = showText as boolean
    }))),
  ),
}
