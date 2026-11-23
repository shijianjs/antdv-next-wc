import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const input = create('antdwc-input', element => {
  element.placeholder = 'Input a number'
  element.maxlength = 16
  element.className = 'input-demo-numeric'
})

const tooltip = create('antdwc-tooltip', element => {
  element.trigger = ['focus']
  element.title = 'Input a number'
  element.placement = 'topLeft'
  element.rootClass = 'numeric-input'
})

let value = ''

function formatTitle(next) {
  if (!next || next === '-') return next || 'Input a number'
  return new Intl.NumberFormat().format(Number(next))
}

input.addEventListener('antdwc-update-value', event => {
  const next = String(event.detail ?? '')
  if (/^-?\\d*(\\.\\d*)?$/.test(next) || next === '' || next === '-') {
    value = next
    tooltip.title = formatTitle(value)
  } else {
    input.value = value
  }
})

input.addEventListener('focusout', () => {
  let next = value
  if (next.endsWith('.') || next === '-') next = next.slice(0, -1)
  value = next.replace(/0*(\\d+)/, '$1')
  input.value = value
  tooltip.title = formatTitle(value)
})

tooltip.append(input)
return tooltip`

/** Numeric input: the WC event keeps a shadowed input controlled and Tooltip reads its title. */
export const tooltipInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'tooltip',
  title: '输入时格式化展示',
  description: '用 Tooltip 包裹 Input，输入值在宿主侧校验，标题实时格式化为千分位。',
  code,
  render: () => {
    const input = create('antdwc-input', (element) => {
      element.placeholder = 'Input a number'
      element.maxlength = 16
      element.className = 'input-demo-numeric'
    })
    const tooltip = create('antdwc-tooltip', (element) => {
      element.trigger = ['focus']
      element.title = 'Input a number'
      element.placement = 'topLeft'
      element.rootClass = 'numeric-input'
    })
    let value = ''
    const formatTitle = (next: string) => {
      if (!next || next === '-') return next || 'Input a number'
      return new Intl.NumberFormat().format(Number(next))
    }
    input.addEventListener('antdwc-update-value', (event) => {
      const next = String((event as CustomEvent).detail ?? '')
      if (/^-?\d*(\.\d*)?$/.test(next) || next === '' || next === '-') {
        value = next
        tooltip.title = formatTitle(value)
      } else {
        input.value = value
      }
    })
    input.addEventListener('focusout', () => {
      let next = value
      if (next.endsWith('.') || next === '-') next = next.slice(0, -1)
      value = next.replace(/0*(\d+)/, '$1')
      input.value = value
      tooltip.title = formatTitle(value)
    })
    tooltip.append(input)
    return tooltip
  },
}
