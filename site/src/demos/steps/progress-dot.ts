import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './steps-demo.css'

const code = `const items = [
  { title: 'Finished', content: 'This is a content.' },
  { title: 'In Progress', content: 'This is a content.' },
  { title: 'Waiting', content: 'This is a content.' },
]

const columns = create('div', element => { element.className = 'steps-dot-columns' })
columns.append(
  create('antdwc-steps', element => { element.type = 'dot'; element.orientation = 'vertical'; element.current = 1; element.items = items }),
  create('antdwc-steps', element => {
    element.type = 'dot'
    element.orientation = 'vertical'
    element.variant = 'outlined'
    element.current = 1
    element.items = items
  }),
)

const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(
  create('antdwc-steps', element => { element.type = 'dot'; element.current = 1; element.items = items }),
  create('antdwc-steps', element => { element.type = 'dot'; element.variant = 'outlined'; element.current = 1; element.items = items }),
  create('antdwc-divider'),
  columns,
)
return stack`

export const progressDotStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'progress-dot',
  title: '点状步骤条',
  description: 'type="dot" 的横向描边/默认两态，以及竖向两组对照。',
  code,
  render: () => {
    const items = [
      {title: 'Finished', content: 'This is a content.'},
      {title: 'In Progress', content: 'This is a content.'},
      {title: 'Waiting', content: 'This is a content.'},
    ]
    const columns = create('div', (element) => { element.className = 'steps-dot-columns' })
    columns.append(create('antdwc-steps', (element) => {
      element.type = 'dot'
      element.orientation = 'vertical'
      element.current = 1
      element.items = items
    }), create('antdwc-steps', (element) => {
      element.type = 'dot'
      element.orientation = 'vertical'
      element.variant = 'outlined'
      element.current = 1
      element.items = items
    }))
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(create('antdwc-steps', (element) => {
      element.type = 'dot'
      element.current = 1
      element.items = items
    }), create('antdwc-steps', (element) => {
      element.type = 'dot'
      element.variant = 'outlined'
      element.current = 1
      element.items = items
    }), create('antdwc-divider'), columns)
    return stack
  },
}
