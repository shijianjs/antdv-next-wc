import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './divider-demo.css'

const text =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista probare, quae sunt a te dicta? Refert tamen, quo modo.'

const code = `const text = 'Lorem ipsum dolor sit amet...'
const green = { root: { borderColor: '#7cb305' } }

return create('div', element => {
  for (const variant of ['solid', 'dotted', 'dashed']) {
    element.append(
      create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
      create('antdwc-divider', divider => {
        divider.variant = variant
        Object.assign(divider, { styles: green })
        divider.append(variant[0].toUpperCase() + variant.slice(1))
      }),
    )
  }
})`

const green = { root: { borderColor: '#7cb305' } }

export const variantDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'variant',
  title: '变体',
  description: 'variant 提供 solid / dotted / dashed；styles.root 把颜色交给语义化节点。',
  code,
  render: () => {
    const paragraph = () =>
      create('antdwc-typography-paragraph', element => element.append(text))
    return create('div', element => {
      element.className = 'divider-demo'
      for (const variant of ['solid', 'dotted', 'dashed'] as const) {
        element.append(
          paragraph(),
          create('antdwc-divider', divider => {
            divider.variant = variant
            Object.assign(divider, { styles: green })
            divider.append(variant.charAt(0).toUpperCase() + variant.slice(1))
          }),
        )
      }
    })
  },
}
