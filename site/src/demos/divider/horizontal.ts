import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './divider-demo.css'

const text =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista probare, quae sunt a te dicta? Refert tamen, quo modo.'

const code = `const text = 'Lorem ipsum dolor sit amet...'

return create('div', element => {
  element.append(
    create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
    create('antdwc-divider'),
    create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
    create('antdwc-divider', divider => {
      divider.dashed = true
    }),
    create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
  )
})`

export const horizontalDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'horizontal',
  title: '水平分割线',
  description: '默认是水平分割线，dashed 切换虚线，不需要额外样式。',
  code,
  render: () =>
    create('div', element => {
      element.className = 'divider-demo'
      element.append(
        create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
        create('antdwc-divider'),
        create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
        create('antdwc-divider', divider => {
          divider.dashed = true
        }),
        create('antdwc-typography-paragraph', paragraph => paragraph.append(text)),
      )
    }),
}
