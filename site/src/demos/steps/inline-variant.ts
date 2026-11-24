import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './steps-demo.css'

const code = `const items = Array.from({ length: 5 }, (_, index) => ({
  title: 'Step ' + (index + 1),
  subTitle: 'Sub Title',
  content: 'This is Step ' + (index + 1),
}))
const offsetItems = items.slice(2)
const styles = {
  itemTitle: { color: '#0958d9' },
  itemSubtitle: { color: '#1677ff' },
  itemRail: { background: '#d9d9d9' },
}

const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(
  create('antdwc-steps', element => { element.className = 'steps-inline-wide'; element.type = 'inline'; element.current = 1; element.items = items; element.styles = { root: { width: '100%' } } }),
  create('antdwc-steps', element => {
    element.className = 'steps-inline-wide'
    element.type = 'inline'
    element.current = 4
    element.status = 'finish'
    element.items = items
    element.styles = { root: { width: '100%' }, ...styles }
  }),
  create('antdwc-steps', element => {
    element.className = 'steps-inline-wide'
    element.type = 'inline'
    element.current = 1
    element.items = offsetItems
    element.offset = 2
    element.styles = { root: { width: '100%' } }
  }),
)
return stack`

export const inlineVariantStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'inline-variant',
  title: '内联样式',
  description: '内联步骤用自己的语义 styles 着色；第三组用 offset=2 与上游 DOM 对齐。',
  code,
  render: () => {
    const items = Array.from({length: 5}, (_, index) => ({
      title: `Step ${index + 1}`,
      subTitle: 'Sub Title',
      content: `This is Step ${index + 1}`,
    }))
    const offsetItems = items.slice(2)
    const styles = {
      itemTitle: {color: '#0958d9'},
      itemSubtitle: {color: '#1677ff'},
      itemRail: {background: '#d9d9d9'},
    }
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(create('antdwc-steps', (element) => {
      element.className = 'steps-inline-wide'
      element.type = 'inline'
      element.current = 1
      element.items = items
      element.styles = { root: { width: '100%' } }
    }), create('antdwc-steps', (element) => {
      element.className = 'steps-inline-wide'
      element.type = 'inline'
      element.current = 4
      element.status = 'finish'
      element.items = items
      element.styles = { root: { width: '100%' }, ...styles }
    }), create('antdwc-steps', (element) => {
      element.className = 'steps-inline-wide'
      element.type = 'inline'
      element.current = 1
      element.items = offsetItems
      element.offset = 2
      element.styles = { root: { width: '100%' } }
    }))
    return stack
  },
}
