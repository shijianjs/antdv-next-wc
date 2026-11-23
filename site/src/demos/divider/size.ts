import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './divider-demo.css'

const text =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista probare, quae sunt a te dicta? Refert tamen, quo modo.'

const code = `const text = 'Lorem ipsum dolor sit amet...'

return create('div', element => {
  for (const size of ['small', 'medium', 'large']) {
    element.append(
      create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
      create('antdwc-divider', divider => { divider.size = size }),
    )
  }
})`

export const sizeDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'size',
  title: '设置分割线的间距大小',
  description: 'size 只影响水平分割线的上下间距，small / medium / large 直接映射到 token。',
  code,
  render: () =>
    create('div', element => {
      element.className = 'divider-demo'
      for (const size of ['small', 'medium', 'large'] as const) {
        element.append(
          create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
          create('antdwc-divider', divider => {
            divider.size = size
          }),
        )
      }
    }),
}
