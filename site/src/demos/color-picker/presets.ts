import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, colorText, presets, row, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const presets = [
  { label: 'primary', colors: ['#e6f4ff', '#bae0ff', '#91caff', '#69b1ff', '#4096ff', '#1677ff', '#0958d9'] },
  { label: 'red', colors: ['#fff1f0', '#ffccc7', '#ffa39e', '#ff7875', '#ff4d4f', '#f5222d', '#cf1322'] },
  { label: 'green', colors: ['#f6ffed', '#d9f7be', '#b7eb8f', '#95de64', '#73d13d', '#52c41a', '#389e0d'] },
]

const state = create('span', node => { node.textContent = 'value=#1677FF' })

const picker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.showText = true
  element.presets = presets
})

picker.addEventListener('antdwc-update-value', event => {
  picker.value = event.detail
  state.textContent = 'value=' + event.detail
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(picker, state)
})`

/** Preset palettes appear at the bottom of the open panel. */
export const presetsColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'presets',
  title: '预设颜色',
  description: 'presets 提供 primary / red / green 三组色板；点击色块通过 update-value 回写 value。',
  code,
  render: () => {
    const state = stateLine('value=#1677FF')
    const picker = colorPicker((element) => {
      element.value = '#1677ff'
      element.showText = true
      element.presets = presets
    })
    syncValue(picker, (value) => {
      state.textContent = `value=${colorText(value)}`
    })
    return row(picker, state)
  },
}
