import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const value = create('antdwc-tag', element => {
  element.color = 'blue'
  element.append('value: (empty)')
})

const input = create('antdwc-input', element => {
  element.placeholder = 'Basic usage'
  element.className = 'input-demo-control'
})

input.addEventListener('antdwc-update-value', event => {
  value.textContent = 'value: ' + (event.detail || '(empty)')
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(input, value)
})`

/** Typing is the event path a framework adapter would bind to. */
export const basicInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'basic',
  title: '基本使用',
  description: 'antdwc-update-value 直接来自输入事件，不需要 v-model。',
  code,
  render: () => {
    const value = create('antdwc-tag', (element) => {
      element.color = 'blue'
      element.append('value: (empty)')
    })
    const input = create('antdwc-input', (element) => {
      element.placeholder = 'Basic usage'
      element.className = 'input-demo-control'
    })
    input.addEventListener('antdwc-update-value', (event) => {
      const next = (event as CustomEvent<string>).detail
      value.textContent = `value: ${next || '(empty)'}`
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(input)
      element.append(value)
    })
  },
}
