import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const styleObject = {input: {fontSize: '14px'}}
const styleFn = info => info.props.size === 'large'
  ? {
      root: {
        backgroundColor: 'rgba(250,250,250, 0.5)',
        borderColor: '#722ed1',
      },
    }
  : {}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-input-number', number => {
      number.placeholder = 'Object'
      number.classes = {root: 'input-number-demo-shard'}
      number.styles = styleObject
    }),
    create('antdwc-input-number', number => {
      number.placeholder = 'Function'
      number.size = 'large'
      number.classes = {root: 'input-number-demo-shard'}
      number.styles = styleFn
    }),
  )
})`

/** Object and function styles; both rows use the same `classes.root`. */
export const styleClassInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'style-class',
  title: '自定义样式和类',
  description: 'styles 支持对象与函数；函数按 size 返回根节点边框和背景。',
  code,
  render: () => {
    const styleObject = { input: { fontSize: '14px' } }
    const styleFn = (info: { props: { size?: string } }) => info.props.size === 'large'
      ? {
          root: {
            backgroundColor: 'rgba(250,250,250, 0.5)',
            borderColor: '#722ed1',
          },
        }
      : {}
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-input-number', (number) => {
          number.placeholder = 'Object'
          number.classes = { root: 'input-number-demo-shard' }
          number.styles = styleObject
        }),
        create('antdwc-input-number', (number) => {
          number.placeholder = 'Function'
          number.size = 'large'
          number.classes = { root: 'input-number-demo-shard' }
          number.styles = styleFn as never
        }),
      )
    })
  },
}
