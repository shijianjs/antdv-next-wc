import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const stack = create('div', element => { element.className = 'radio-stack' })
const row = create('div', element => { element.className = 'radio-row' })
const first = create('antdwc-radio', element => {
  element.checked = false
  element.disabled = true
  element.append('Disabled')
})
const second = create('antdwc-radio', element => {
  element.checked = true
  element.disabled = true
  element.append('Disabled')
})
row.append(first, second)
const toggle = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Enable radios')
})
toggle.addEventListener('antdwc-click', () => {
  const next = !first.disabled
  first.disabled = next
  second.disabled = next
  toggle.textContent = next ? 'Enable radios' : 'Toggle disabled'
})
stack.append(row, toggle)
return stack`

/** Both radios share one disabled flag so the toggle switches the pair together. */
export const disabledRadioDemo: DemoDefinition = {
  component: 'radio',
  slug: 'disabled',
  title: '禁用',
  description: '两个 Radio 共用 disabled 状态，由按钮统一切换。',
  code,
  render: () => {
    const stack = create('div', (element) => { element.className = 'radio-stack' })
    const row = create('div', (element) => { element.className = 'radio-row' })
    const first = create('antdwc-radio', (element) => {
      element.checked = false
      element.disabled = true
      element.append('Disabled')
    })
    const second = create('antdwc-radio', (element) => {
      element.checked = true
      element.disabled = true
      element.append('Disabled')
    })
    row.append(first, second)
    const toggle = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Enable radios')
    })
    toggle.addEventListener('antdwc-click', () => {
      const next = !first.disabled
      first.disabled = next
      second.disabled = next
      toggle.textContent = next ? 'Enable radios' : 'Toggle disabled'
    })
    stack.append(row, toggle)
    return stack
  },
}
