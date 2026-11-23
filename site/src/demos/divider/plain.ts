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
    create('antdwc-divider', divider => {
      divider.plain = true
      divider.append('Text')
    }),
    paragraph(),
    create('antdwc-divider', divider => {
      divider.plain = true
      divider.titlePlacement = 'left'
      divider.append('Left Text')
    }),
    paragraph(),
    create('antdwc-divider', divider => {
      divider.plain = true
      divider.titlePlacement = 'right'
      divider.append('Right Text')
    }),
    paragraph(),
  )
})`

export const plainDividerDemo: DemoDefinition = {
  component: 'divider',
  slug: 'plain',
  title: '分割文字使用正文样式',
  description: 'plain 让标题文字回到正文样式，位置仍由 titlePlacement 控制。',
  code,
  render: () => {
    const paragraph = () =>
      create('antdwc-typography-paragraph', element => element.append(text))
    return create('div', element => {
      element.className = 'divider-demo'
      element.append(
        paragraph(),
        create('antdwc-divider', divider => {
          divider.plain = true
          divider.append('Text')
        }),
        paragraph(),
        create('antdwc-divider', divider => {
          divider.plain = true
          divider.titlePlacement = 'left'
          divider.append('Left Text')
        }),
        paragraph(),
        create('antdwc-divider', divider => {
          divider.plain = true
          divider.titlePlacement = 'right'
          divider.append('Right Text')
        }),
        paragraph(),
      )
    })
  },
}
