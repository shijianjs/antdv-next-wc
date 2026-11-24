import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, stack, stateLine } from './shared'
import './color-picker-demo.css'

const code = `return create('antdwc-color-picker', picker => {
  picker.value = '#1677ff'
  picker.showText = true
  picker.disabled = true
})`

/** Disabled picker still shows the selected colour and label. */
export const disabledColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'disabled',
  title: '禁用',
  description: 'disabled 锁定触发器，色块与文本仍然显示。',
  code,
  render: () => stack(
    colorPicker((element) => {
      element.value = '#1677ff'
      element.showText = true
      element.disabled = true
    }),
    stateLine('disabled=true'),
  ),
}
