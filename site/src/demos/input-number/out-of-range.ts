import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const number = create('antdwc-input-number', element => {
  element.value = '99'
  element.min = 1
  element.max = 10
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

const reset = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Reset')
  element.addEventListener('click', () => {
    number.value = 99
  })
})

return create('antdwc-flex', element => {
  element.gap = 'small'
  element.align = 'center'
  element.append(number, reset)
})`

/** Controlled out-of-range value keeps the warning styling from upstream. */
export const outOfRangeInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'out-of-range',
  title: '超出范围',
  description: '受控 value=99 超出 max=10，InputNumber 显示警告；Reset 回到 99。',
  code,
  render: () => {
    const number = create('antdwc-input-number', (element) => {
      element.value = '99'
      element.min = 1
      element.max = 10
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })
    const reset = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Reset')
      element.addEventListener('click', () => {
        number.value = 99
      })
    })
    return create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.align = 'center'
      element.append(number, reset)
    })
  },
}
