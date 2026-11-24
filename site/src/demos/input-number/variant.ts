import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const make = (variant, placeholder) => create('antdwc-input-number', element => {
  element.placeholder = placeholder
  if (variant) element.variant = variant
  element.className = 'input-number-demo-variant'
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 12
  element.append(
    make(null, 'Outlined'),
    make('filled', 'Filled'),
    make('borderless', 'Borderless'),
    make('underlined', 'Underlined'),
  )
})`

/** Four input variants: outlined / filled / borderless / underlined. */
export const variantInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'variant',
  title: '形态变体',
  description: 'variant 四种形态共用同一个包装层，不额外写内联样式。',
  code,
  render: () => {
    const make = (variant: 'filled' | 'borderless' | 'underlined' | null, placeholder: string) =>
      create('antdwc-input-number', (element) => {
        element.placeholder = placeholder
        if (variant) element.variant = variant
        element.className = 'input-number-demo-variant'
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 12
      element.append(
        make(null, 'Outlined'),
        make('filled', 'Filled'),
        make('borderless', 'Borderless'),
        make('underlined', 'Underlined'),
      )
    })
  },
}
