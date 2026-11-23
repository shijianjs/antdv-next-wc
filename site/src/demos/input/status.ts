import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const prefix = () =>
  slot('prefix', create('span', element => {
    element.className = 'input-demo-glyph'
    element.append('!')
  }))

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-input', input => {
      input.status = 'error'
      input.placeholder = 'Error'
      input.className = 'input-demo-control'
    }),
    create('antdwc-input', input => {
      input.status = 'warning'
      input.placeholder = 'Warning'
      input.className = 'input-demo-control'
    }),
    create('antdwc-input', input => {
      input.status = 'error'
      input.placeholder = 'Error with prefix'
      input.className = 'input-demo-control'
      input.append(prefix())
    }),
    create('antdwc-input', input => {
      input.status = 'warning'
      input.placeholder = 'Warning with prefix'
      input.className = 'input-demo-control'
      input.append(prefix())
    }),
  )
})`

/** `status` only maps to component state; no extra validation markup is added. */
export const statusInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'status',
  title: '自定义状态',
  description: 'error / warning 由组件 status 控制，前缀图标走 prefix 插槽。',
  code,
  render: () => {
    const prefix = () =>
      slot(
        'prefix',
        create('span', (element) => {
          element.className = 'input-demo-glyph'
          element.append('!')
        }),
      )
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-input', (input) => {
          input.status = 'error'
          input.placeholder = 'Error'
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.status = 'warning'
          input.placeholder = 'Warning'
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.status = 'error'
          input.placeholder = 'Error with prefix'
          input.className = 'input-demo-control'
          input.append(prefix())
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.status = 'warning'
          input.placeholder = 'Warning with prefix'
          input.className = 'input-demo-control'
          input.append(prefix())
        }),
      )
    })
  },
}
