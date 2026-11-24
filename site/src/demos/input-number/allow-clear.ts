import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const status = create('span', element => {
  element.className = 'input-number-demo-status'
  element.append('cleared: 0')
})

let cleared = 0
const first = create('antdwc-input-number', element => {
  element.value = 3
  element.allowClear = true
  element.className = 'input-number-demo-wide'
  element.addEventListener('antdwc-clear', () => {
    cleared += 1
    status.textContent = 'cleared: ' + cleared
    element.value = null
  })
})

const second = create('antdwc-input-number', element => {
  element.value = 10
  element.suffix = 'RMB'
  element.allowClear = {clearIcon: '⊗'}
  element.className = 'input-number-demo-wide'
  element.addEventListener('antdwc-clear', () => {
    element.value = null
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(first, second, status)
})`

/** `allowClear` shows the clear button; `clearIcon` can be replaced. */
export const allowClearInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'allow-clear',
  title: '允许清除',
  description: 'allowClear 触发 antdwc-clear，清空后 value 写回 null；第二行自定义清空图标。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'input-number-demo-status'
      element.append('cleared: 0')
    })
    let cleared = 0
    const first = create('antdwc-input-number', (element) => {
      element.value = 3
      element.allowClear = true
      element.className = 'input-number-demo-wide'
      element.addEventListener('antdwc-clear', () => {
        cleared += 1
        status.textContent = `cleared: ${cleared}`
        element.value = null
      })
    })
    const second = create('antdwc-input-number', (element) => {
      element.value = 10
      element.suffix = 'RMB'
      element.allowClear = { clearIcon: '⊗' }
      element.className = 'input-number-demo-wide'
      element.addEventListener('antdwc-clear', () => {
        element.value = null
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(first, second, status)
    })
  },
}
