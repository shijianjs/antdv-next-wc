import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { standardItems } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Finished', content: 'This is a content.' },
  { title: 'In Progress', content: 'This is a content.' },
  { title: 'Waiting', content: 'This is a content.' },
]
const classes = { root: 'steps-demo-root' }
const stylesObject = {
  root: {
    border: '2px dashed #d9d9d9',
    borderRadius: '8px',
    padding: '24px',
  },
  itemIcon: { borderRadius: '30%' },
  itemContent: { fontStyle: 'italic' },
}
const stylesFn = info => info && info.props && info.props.type === 'navigation'
  ? { root: { border: '2px solid #1890ff', borderRadius: '8px', padding: '16px' } }
  : {}

const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(
  create('antdwc-steps', element => {
    element.current = 1
    element.items = items
    element.classes = classes
    element.styles = stylesObject
  }),
  create('antdwc-steps', element => {
    element.type = 'navigation'
    element.current = 1
    element.items = items
    element.classes = classes
    element.styles = stylesFn
  }),
)
return stack`

export const styleClassStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'style-class',
  title: '自定义样式',
  description: '对象 styles 给默认步骤虚线框与圆角图标；函数 styles 按 type 给导航步骤蓝色实线。classes 落在 shadow 内，视觉由 styles 提供。',
  code,
  render: () => {
    const items = standardItems()
    const classes = {root: 'steps-demo-root'}
    const stylesObject = {
      root: {
        border: '2px dashed #d9d9d9',
        borderRadius: '8px',
        padding: '24px',
      },
      itemIcon: {borderRadius: '30%'},
      itemContent: {fontStyle: 'italic'},
    }
    const stylesFn = (info?: {props?: {type?: string}}) =>
      info?.props?.type === 'navigation'
        ? {root: {border: '2px solid #1890ff', borderRadius: '8px', padding: '16px'}}
        : {}
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(create('antdwc-steps', (element) => {
      element.current = 1
      element.items = items
      element.classes = classes
      element.styles = stylesObject
    }), create('antdwc-steps', (element) => {
      element.type = 'navigation'
      element.current = 1
      element.items = items
      element.classes = classes
      element.styles = stylesFn
    }))
    return stack
  },
}
