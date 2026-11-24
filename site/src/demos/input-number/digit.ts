import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const status = create('span', element => {
  element.className = 'input-number-demo-status'
  element.append('value: 1')
})

const number = create('antdwc-input-number', element => {
  element.value = 1
  element.min = 0
  element.max = 10
  element.step = 0.00000000000001
  element.stringMode = true
  element.className = 'input-number-demo-digit'
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
    status.textContent = 'value: ' + String(event.detail)
  })
})

return create('div', element => {
  element.className = 'input-number-demo-column'
  element.append(number, status)
})`

/** `stringMode` keeps high-precision decimals as strings. */
export const digitInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'digit',
  title: '高精度小数',
  description: 'stringMode 下 update 事件返回字符串，步长可到 1e-14。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'input-number-demo-status'
      element.append('value: 1')
    })
    const number = create('antdwc-input-number', (element) => {
      element.value = 1
      element.min = 0
      element.max = 10
      element.step = 0.00000000000001
      element.stringMode = true
      element.className = 'input-number-demo-digit'
      element.addEventListener('antdwc-update-value', (event) => {
        const value = (event as CustomEvent).detail
        element.value = value
        status.textContent = `value: ${String(value)}`
      })
    })
    return create('div', (element) => {
      element.className = 'input-number-demo-column'
      element.append(number, status)
    })
  },
}
