import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    create('antdwc-input', input => {
      input.showCount = true
      input.maxlength = 20
      input.className = 'input-demo-control'
    }),
    create('antdwc-textarea', textarea => {
      textarea.showCount = true
      textarea.maxlength = 100
      textarea.placeholder = 'can resize'
      textarea.className = 'input-demo-textarea'
    }),
    create('antdwc-textarea', textarea => {
      textarea.showCount = true
      textarea.maxlength = 100
      textarea.placeholder = 'disable resize'
      textarea.className = 'input-demo-textarea input-demo-textarea-fixed'
    }),
  )
})`

/** Counting is rendered by the wrapped component; the host supplies only limits. */
export const showCountInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'show-count',
  title: '带字数提示',
  description: 'showCount + maxlength 由 Input / TextArea 内部计算，第三项用 CSS 固定高度禁用手动 resize。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        create('antdwc-input', (input) => {
          input.showCount = true
          input.maxlength = 20
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.showCount = true
          textarea.maxlength = 100
          textarea.placeholder = 'can resize'
          textarea.className = 'input-demo-textarea'
        }),
      )
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.showCount = true
          textarea.maxlength = 100
          textarea.placeholder = 'disable resize'
          textarea.className = 'input-demo-textarea input-demo-textarea-fixed'
        }),
      )
    }),
}
