import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './divider-demo.css'

const text =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista probare, quae sunt a te dicta? Refert tamen, quo modo.'

const code = `const text = 'Lorem ipsum dolor sit amet...'

const paragraph = () =>
  create('antdwc-typography-paragraph', element => element.append(text))

return create('div', element => {
  element.append(
    paragraph(),
    create('antdwc-divider', divider => divider.append('Text')),
    paragraph(),
    create('antdwc-divider', divider => {
      divider.titlePlacement = 'left'
      divider.append('Left Text')
    }),
    paragraph(),
    create('antdwc-divider', divider => {
      divider.titlePlacement = 'right'
      divider.append('Right Text')
    }),
    paragraph(),
  )
})`

export const withTextDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'with-text',
  title: '带文字的分割线',
  description: 'titlePlacement 控制文字位置，slot 内容由包装层原样投影。',
  code,
  render: () => {
    const paragraph = () =>
      create('antdwc-typography-paragraph', element => element.append(text))
    return create('div', element => {
      element.className = 'divider-demo'
      element.append(
        paragraph(),
        create('antdwc-divider', divider => divider.append('Text')),
        paragraph(),
        create('antdwc-divider', divider => {
          divider.titlePlacement = 'left'
          divider.append('Left Text')
        }),
        paragraph(),
        create('antdwc-divider', divider => {
          divider.titlePlacement = 'right'
          divider.append('Right Text')
        }),
        paragraph(),
      )
    })
  },
}
