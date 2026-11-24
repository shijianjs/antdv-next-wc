import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const number = create('antdwc-input-number', element => {
  element.value = 3
  element.min = 1
  element.max = 10
  element.disabled = true
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

const toggle = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Toggle disabled')
  element.addEventListener('click', () => {
    number.disabled = !number.disabled
    toggle.textContent = number.disabled ? 'Enable' : 'Disable'
  })
})

return create('div', element => {
  element.className = 'input-number-demo-column'
  element.append(number, toggle)
})`

/** Button toggles the `disabled` property on the live element. */
export const disabledInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'disabled',
  title: '禁用',
  description: '按钮直接切换 input-number 的 disabled，组件仍保持当前值。',
  code,
  render: () => {
    const number = create('antdwc-input-number', (element) => {
      element.value = 3
      element.min = 1
      element.max = 10
      element.disabled = true
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })
    const toggle = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Toggle disabled')
      element.addEventListener('click', () => {
        number.disabled = !number.disabled
        element.textContent = number.disabled ? 'Enable' : 'Disable'
      })
    })
    return create('div', (element) => {
      element.className = 'input-number-demo-column'
      element.append(number, toggle)
    })
  },
}
