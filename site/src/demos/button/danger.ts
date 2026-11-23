import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const types = ['primary', undefined, 'dashed', 'text', 'link']

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  for (const type of types) {
    element.append(
      create('antdwc-button', button => {
        if (type) button.type = type
        button.danger = true
        button.append(type || 'default')
      }),
    )
  }
})`

/** danger combines with every button type, including text and link. */
export const dangerButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'danger',
  title: '危险按钮',
  description: 'danger 与 primary / default / dashed / text / link 五种语义组合。',
  code,
  render: () => {
    const types = ['primary', undefined, 'dashed', 'text', 'link'] as const
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'small'
      for (const type of types) {
        element.append(
          create('antdwc-button', (button) => {
            if (type) button.type = type
            button.danger = true
            button.append(type ?? 'default')
          }),
        )
      }
    })
  },
}
