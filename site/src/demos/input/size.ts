import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-input', input => {
      input.size = 'large'
      input.placeholder = 'large size'
    }),
    create('antdwc-input', input => {
      input.placeholder = 'default size'
    }),
    create('antdwc-input', input => {
      input.size = 'small'
      input.placeholder = 'small size'
    }),
  )
})`

/** Size is resolved by the wrapped Input; the page adds no height rule. */
export const sizeInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'size',
  title: '三种大小',
  description: 'large / 默认 / small 三种高度全部来自组件本身。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-input', (element) => {
          element.size = 'large'
          element.placeholder = 'large size'
          element.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input', (element) => {
          element.placeholder = 'default size'
          element.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input', (element) => {
          element.size = 'small'
          element.placeholder = 'small size'
          element.className = 'input-demo-control'
        }),
      )
    }),
}
