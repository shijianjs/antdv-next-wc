import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-input-password', input => {
      input.placeholder = 'input password'
    }),
    create('antdwc-input-password', input => {
      input.placeholder = 'disabled input password'
      input.disabled = true
    }),
  )
})`

/** Password is its own tag; visibility toggle stays inside the wrapped component. */
export const passwordInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'password-input',
  title: '密码框',
  description: '密码可见性切换由组件内部处理，宿主只给 placeholder 和 disabled。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-input-password', (element) => {
          element.placeholder = 'input password'
          element.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input-password', (element) => {
          element.placeholder = 'disabled input password'
          element.disabled = true
          element.className = 'input-demo-control'
        }),
      )
    }),
}
