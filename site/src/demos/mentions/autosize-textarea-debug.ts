import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const make = (placeholder, styles) => create('antdwc-mentions', element => {
  element.value = 'This textarea can grow.\\nDrag the corner or add lines.'
  element.rows = 4
  element.style.width = '100%'
  element.placeholder = placeholder
  if (styles) element.styles = styles
  element.options = [{ value: 'afc163', label: 'afc163' }]
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    make('Default resize handle'),
    make('Resize disabled with styles.textarea', { textarea: { resize: 'none' } }),
  )
})`

/** Textarea resize behaviour, with a styles override for the second field. */
export const autosizeTextareaMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'autosize-textarea-debug',
  title: 'Textarea 尺寸调试',
  description:
    '第一个保留原生拖拽手柄；第二个通过 styles.textarea.resize=none 禁用拖拽，验证样式能进入 shadow 内的 textarea。',
  code,
  render: () => {
    const make = (placeholder: string, styles?: Record<string, unknown>) =>
      create('antdwc-mentions', (element) => {
        element.value = 'This textarea can grow.\nDrag the corner or add lines.'
        element.rows = 4
        element.style.width = '100%'
        element.placeholder = placeholder
        if (styles) element.styles = styles
        element.options = [{value: 'afc163', label: 'afc163'}]
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        make('Default resize handle'),
        make('Resize disabled with styles.textarea', {textarea: {resize: 'none'}}),
      )
    })
  },
}
