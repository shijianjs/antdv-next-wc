import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { standardItems } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Finished', content: 'This is a content.' },
  { title: 'In Progress', content: 'This is a content.' },
  { title: 'Waiting', content: 'This is a content.' },
]

const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(
  create('antdwc-steps', element => {
    element.current = 1
    element.titlePlacement = 'vertical'
    element.ellipsis = true
    element.items = items
  }),
  create('antdwc-steps', element => {
    element.current = 1
    element.percent = 60
    element.titlePlacement = 'vertical'
    element.items = items
  }),
  create('antdwc-steps', element => {
    element.current = 1
    element.percent = 80
    element.size = 'small'
    element.titlePlacement = 'vertical'
    element.items = items
  }),
)
return stack`

export const titlePlacementStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'title-placement',
  title: '标题位置',
  description: '标题竖排在图标下方；ellipsis 与 percent=60/80 展示不同的轨道填充。',
  code,
  render: () => {
    const items = standardItems()
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(create('antdwc-steps', (element) => {
      element.current = 1
      element.titlePlacement = 'vertical'
      element.ellipsis = true
      element.items = items
    }), create('antdwc-steps', (element) => {
      element.current = 1
      element.percent = 60
      element.titlePlacement = 'vertical'
      element.items = items
    }), create('antdwc-steps', (element) => {
      element.current = 1
      element.percent = 80
      element.size = 'small'
      element.titlePlacement = 'vertical'
      element.items = items
    }))
    return stack
  },
}
