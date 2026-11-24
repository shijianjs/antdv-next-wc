import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const status = create('span', element => {
  element.className = 'input-number-demo-status'
  element.append('spinner: 3')
})

const make = (variant, placeholder) => create('antdwc-input-number', element => {
  element.value = 3
  element.min = 1
  element.max = 10
  element.mode = 'spinner'
  element.placeholder = placeholder
  element.className = 'input-number-demo-spinner'
  if (variant) element.variant = variant
  element.addEventListener('antdwc-change', event => {
    status.textContent = 'spinner: ' + String(event.detail)
    element.value = event.detail
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(make(null, 'Outlined'), make('filled', 'Filled'), status)
})`

/** Digit spinner mode in outlined and filled variants. */
export const spinnerInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'spinner',
  title: '数字拨轮',
  description: 'mode=spinner 切换拨轮形态，variant 决定表框样式，change 同步状态。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'input-number-demo-status'
      element.append('spinner: 3')
    })
    const make = (variant: 'filled' | null, placeholder: string) =>
      create('antdwc-input-number', (element) => {
        element.value = 3
        element.min = 1
        element.max = 10
        element.mode = 'spinner'
        element.placeholder = placeholder
        element.className = 'input-number-demo-spinner'
        if (variant) element.variant = variant
        element.addEventListener('antdwc-change', (event) => {
          const value = (event as CustomEvent).detail
          status.textContent = `spinner: ${String(value)}`
          element.value = value
        })
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(make(null, 'Outlined'), make('filled', 'Filled'), status)
    })
  },
}
