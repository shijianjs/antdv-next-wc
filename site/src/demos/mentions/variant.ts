import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const make = (variant, placeholder) => create('antdwc-mentions', element => {
  element.variant = variant
  element.placeholder = placeholder
  element.style.width = '100%'
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    make(undefined, 'Outlined'),
    make('filled', 'Filled'),
    make('borderless', 'Borderless'),
    make('underlined', 'Underlined'),
  )
})`

/** Four Mentions variants. */
export const variantMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'variant',
  title: '形态变体',
  description: 'outlined / filled / borderless / underlined 四种输入框形态。',
  code,
  render: () => {
    const make = (
      variant: 'filled' | 'borderless' | 'underlined' | undefined,
      placeholder: string,
    ) =>
      create('antdwc-mentions', (element) => {
        element.variant = variant
        element.placeholder = placeholder
        element.style.width = '100%'
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        make(undefined, 'Outlined'),
        make('filled', 'Filled'),
        make('borderless', 'Borderless'),
        make('underlined', 'Underlined'),
      )
    })
  },
}
