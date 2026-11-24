import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, stack } from './shared'
import './color-picker-demo.css'

const code = `return create('antdwc-color-picker', element => {
  element.value = '#1677ff'
})`

/** Simplest single-color picker. */
export const basicColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'basic',
  title: '基本使用',
  description: 'value 直接给十六进制颜色，触发器显示色块。',
  code,
  render: () => stack(colorPicker((element) => {
    element.value = '#1677ff'
  })),
}
