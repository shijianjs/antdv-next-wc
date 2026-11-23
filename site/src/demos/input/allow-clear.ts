import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-input', input => {
      input.allowClear = true
      input.placeholder = 'input with clear icon'
      input.className = 'input-demo-control'
    }),
    create('antdwc-input', input => {
      input.allowClear = { tabIndex: -1 }
      input.placeholder = 'clear icon is skipped by Tab'
      input.className = 'input-demo-control'
    }),
    create('antdwc-textarea', textarea => {
      textarea.allowClear = true
      textarea.placeholder = 'textarea with clear icon'
      textarea.rows = 3
      textarea.className = 'input-demo-textarea'
    }),
  )
})`

/** allowClear accepts either a boolean or a config object. */
export const allowClearInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'allowClear',
  title: '带移除图标',
  description: 'Input 与 TextArea 都支持 allowClear；对象形态可以设置 clear 按钮的 tabIndex。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-input', (input) => {
          input.allowClear = true
          input.placeholder = 'input with clear icon'
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.allowClear = { tabIndex: -1 }
          input.placeholder = 'clear icon is skipped by Tab'
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.allowClear = true
          textarea.placeholder = 'textarea with clear icon'
          textarea.rows = 3
          textarea.className = 'input-demo-textarea'
        }),
      )
    }),
}
