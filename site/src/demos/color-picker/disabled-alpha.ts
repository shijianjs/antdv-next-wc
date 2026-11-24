import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, stack, stateLine } from './shared'
import './color-picker-demo.css'

const code = `return create('antdwc-color-picker', picker => {
  picker.value = '#1677ff'
  picker.disabledAlpha = true
})`

/** Alpha channel is locked while the colour remains editable. */
export const disabledAlphaColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'disabled-alpha',
  title: '禁用透明度',
  description: 'disabledAlpha=true 去掉透明度滑杆，颜色本身仍可选。',
  code,
  render: () => stack(
    colorPicker((element) => {
      element.value = '#1677ff'
      element.disabledAlpha = true
    }),
    stateLine('disabledAlpha=true'),
  ),
}
