import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const status = create('span', element => {
  element.className = 'input-number-demo-status'
  element.append('wheel: idle')
})

const number = create('antdwc-input-number', element => {
  element.value = 3
  element.min = 1
  element.max = 10
  element.changeOnWheel = true
  element.addEventListener('antdwc-change', event => {
    status.textContent = 'wheel changed: ' + String(event.detail)
    element.value = event.detail
  })
})

return create('div', element => {
  element.className = 'input-number-demo-column'
  element.append(number, status)
})`

/** Mouse wheel increments when `changeOnWheel` is enabled. */
export const changeOnWheelInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'change-on-wheel',
  title: '滚轮控制',
  description: 'changeOnWheel 开启后滚轮会改值，change 事件同步到状态行。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'input-number-demo-status'
      element.append('wheel: idle')
    })
    const number = create('antdwc-input-number', (element) => {
      element.value = 3
      element.min = 1
      element.max = 10
      element.changeOnWheel = true
      element.addEventListener('antdwc-change', (event) => {
        const value = (event as CustomEvent).detail
        status.textContent = `wheel changed: ${String(value)}`
        element.value = value
      })
    })
    return create('div', (element) => {
      element.className = 'input-number-demo-column'
      element.append(number, status)
    })
  },
}
