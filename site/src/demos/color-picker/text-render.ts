import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, colorText, stack, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const text = create('antdwc-color-picker', picker => {
  picker.value = '#1677ff'
  picker.showText = true
  picker.allowClear = true
})

const custom = create('antdwc-color-picker', picker => {
  picker.value = '#1677ff'
  picker.showText = true
})

const open = create('antdwc-color-picker', picker => {
  picker.value = '#1677ff'
  picker.showText = true
  picker.addEventListener('antdwc-update-open', event => {
    picker.open = event.detail
  })
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(text, custom, open)
})`

/** showText keeps the hex label visible beside the swatch. */
export const textRenderColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'text-render',
  title: '触发器文本',
  description: 'showText=true 显示十六进制文本；上游 showText 作用域插槽在 WC 版退化为默认文本，第三个 picker 展示受控 open。',
  code,
  render: () => {
    const state = stateLine('text=default')
    const text = colorPicker((element) => {
      element.value = '#1677ff'
      element.showText = true
      element.allowClear = true
    })
    const custom = colorPicker((element) => {
      element.value = '#1677ff'
      element.showText = true
    })
    const open = colorPicker((element) => {
      element.value = '#1677ff'
      element.showText = true
    })
    syncValue(text, value => {
      state.textContent = `default text=${colorText(value)}`
    })
    syncValue(custom, value => {
      state.textContent = `custom slot→default text=${colorText(value)}`
    })
    open.addEventListener('antdwc-update-open', (event) => {
      const next = Boolean((event as CustomEvent).detail)
      open.open = next
      state.textContent = `custom trigger open=${next}`
    })
    return stack(text, custom, open, state)
  },
}
