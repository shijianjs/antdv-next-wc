import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const number = create('antdwc-input-number', element => {
  element.value = 3
  element.min = 1
  element.max = 10
  element.keyboard = true
})

const toggle = create('antdwc-checkbox', element => {
  element.checked = true
  element.append('Toggle keyboard')
  element.addEventListener('antdwc-update-checked', event => {
    number.keyboard = Boolean(event.detail)
  })
})

return create('antdwc-flex', element => {
  element.gap = 'small'
  element.align = 'center'
  element.append(number, toggle)
})`

/** Checkbox controls whether arrow keys step the value. */
export const keyboardInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'keyboard',
  title: '键盘行为',
  description: 'keyboard 决定方向键是否步进；checkbox 的 update 事件直接写入该属性。',
  code,
  render: () => {
    const number = create('antdwc-input-number', (element) => {
      element.value = 3
      element.min = 1
      element.max = 10
      element.keyboard = true
    })
    const toggle = create('antdwc-checkbox', (element) => {
      element.checked = true
      element.append('Toggle keyboard')
      element.addEventListener('antdwc-update-checked', (event) => {
        number.keyboard = Boolean((event as CustomEvent).detail)
      })
    })
    return create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.align = 'center'
      element.append(number, toggle)
    })
  },
}
