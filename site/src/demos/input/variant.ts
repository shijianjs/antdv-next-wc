import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const variants = [
  ['Outlined', undefined],
  ['Filled', 'filled'],
  ['Borderless', 'borderless'],
  ['Underlined', 'underlined'],
]

const inputs = variants.map(([placeholder, variant]) =>
  create('antdwc-input', input => {
    input.placeholder = placeholder
    input.className = 'input-demo-control'
    if (variant) input.variant = variant
    input.value = 'Hello, Antdv-Next'
  }),
)

for (const input of inputs) {
  input.addEventListener('antdwc-update-value', event => {
    for (const peer of inputs) peer.value = event.detail
  })
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(...inputs)
})`

/** One shared value across four variants; each host receives the same update. */
export const variantInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'variant',
  title: '形态变体',
  description: 'outlined / filled / borderless / underlined 由组件 variant 决定，宿主不补边框样式。',
  code,
  render: () => {
    const variants: Array<[string, 'filled' | 'borderless' | 'underlined' | undefined]> = [
      ['Outlined', undefined],
      ['Filled', 'filled'],
      ['Borderless', 'borderless'],
      ['Underlined', 'underlined'],
    ]
    const inputs = variants.map(([placeholder, variant]) =>
      create('antdwc-input', (element) => {
        element.placeholder = placeholder
        element.className = 'input-demo-control'
        if (variant) element.variant = variant
        element.value = 'Hello, Antdv-Next'
      }),
    )
    for (const input of inputs) {
      input.addEventListener('antdwc-update-value', (event) => {
        const next = String((event as CustomEvent).detail ?? '')
        for (const peer of inputs) peer.value = next
      })
    }
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(...inputs)
    })
  },
}
