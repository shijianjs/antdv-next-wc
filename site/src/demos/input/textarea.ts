import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    create('antdwc-textarea', textarea => {
      textarea.rows = 4
      textarea.className = 'input-demo-textarea'
    }),
    create('antdwc-textarea', textarea => {
      textarea.rows = 4
      textarea.placeholder = 'maxLength is 6'
      textarea.maxlength = 6
      textarea.className = 'input-demo-textarea'
    }),
  )
})`

/** TextArea is a separate tag, not an Input `type` switch. */
export const textareaInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'textarea',
  title: '文本域',
  description: 'antdwc-textarea 直接映射 TextArea，rows 与 maxlength 走组件 props。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.rows = 4
          textarea.className = 'input-demo-textarea'
        }),
      )
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.rows = 4
          textarea.placeholder = 'maxLength is 6'
          textarea.maxlength = 6
          textarea.className = 'input-demo-textarea'
        }),
      )
    }),
}
