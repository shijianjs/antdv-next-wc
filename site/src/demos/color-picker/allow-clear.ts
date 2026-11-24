import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, row, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const state = create('span', node => { node.textContent = 'value=#1677FF' })

const picker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.allowClear = true
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
    state.textContent = 'value=' + event.detail
  })
  element.addEventListener('antdwc-clear', () => {
    element.value = undefined
    state.textContent = 'cleared'
  })
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(picker, state)
})`

/** allowClear adds a clear affordance and emits both update-value and clear. */
export const allowClearColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'allow-clear',
  title: '清除颜色',
  description: 'allowClear 显示清除按钮；点击后 value 清空并回传 clear 事件。',
  code,
  render: () => {
    const state = stateLine('value=#1677FF')
    const picker = colorPicker((element) => {
      element.value = '#1677ff'
      element.allowClear = true
    })
    syncValue(picker, value => {
      state.textContent = `value=${String(value)}`
    })
    picker.addEventListener('antdwc-clear', () => {
      picker.value = undefined
      state.textContent = 'cleared'
    })
    return row(picker, state)
  },
}
