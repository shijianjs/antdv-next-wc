import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, colorText, row, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const picker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'open'
  button.style.backgroundColor = '#1677ff'
})

picker.append(trigger)

picker.addEventListener('antdwc-update-value', event => {
  picker.value = event.detail
  trigger.style.backgroundColor = event.detail
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(picker)
})`

/** A button in the default slot acts as the picker trigger. */
export const triggerColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'trigger',
  title: '自定义触发器',
  description: '默认插槽里的按钮即触发器，按钮底色随 update-value 同步为当前颜色。',
  code,
  render: () => {
    const state = stateLine('value=#1677FF')
    const button = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.textContent = 'open'
      element.style.backgroundColor = '#1677ff'
    })
    const picker = colorPicker((element) => {
      element.value = '#1677ff'
      element.append(button)
    })
    syncValue(picker, (value) => {
      const color = colorText(value)
      button.style.backgroundColor = color
      state.textContent = `value=${color}`
    })
    return row(picker, state)
  },
}
