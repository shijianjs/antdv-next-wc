import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, colorText, stack, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const gradient = () => [
  {color: 'rgb(16, 142, 233)', percent: 0},
  {color: 'rgb(135, 208, 104)', percent: 100},
]

const code = `const gradient = [
  { color: 'rgb(16, 142, 233)', percent: 0 },
  { color: 'rgb(135, 208, 104)', percent: 100 },
]

const both = create('antdwc-color-picker', picker => {
  picker.value = gradient.map(item => ({ ...item }))
  picker.allowClear = true
  picker.showText = true
  picker.mode = ['single', 'gradient']
})

const gradientOnly = create('antdwc-color-picker', picker => {
  picker.value = gradient.map(item => ({ ...item }))
  picker.allowClear = true
  picker.showText = true
  picker.mode = 'gradient'
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(both, gradientOnly)
})`

/** Gradient mode, first allowing single too. */
export const lineGradientColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'line-gradient',
  title: '渐变色',
  description: 'mode=[single, gradient] 可在单色与渐变间切换；第二个锁定 gradient，支持 allowClear。',
  code,
  render: () => {
    const state = stateLine('mode=single,gradient')
    const both = colorPicker((element) => {
      element.value = gradient()
      element.allowClear = true
      element.showText = true
      element.mode = ['single', 'gradient']
    })
    const gradientOnly = colorPicker((element) => {
      element.value = gradient()
      element.allowClear = true
      element.showText = true
      element.mode = 'gradient'
    })
    syncValue(both, value => {
      state.textContent = `both=${colorText(value)}`
    })
    syncValue(gradientOnly, value => {
      state.textContent = `gradient=${colorText(value)}`
    })
    return stack(both, gradientOnly, state)
  },
}
