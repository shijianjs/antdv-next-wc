import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const inner = top => create('antdwc-card', element => {
  element.type = 'inner'
  element.title = 'Inner Card title'
  element.styles = {root: {marginTop: top}}
  element.append(slot('extra', create('a', link => { link.href = '#'; link.append('More') })))
  element.append('Inner Card content')
})
return create('antdwc-card', element => {
  element.title = 'Card title'
  element.append(inner('0px'), inner('16px'))
})`

export const innerCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'inner',
  title: '内嵌卡片',
  description: '普通卡片内部再放 type=inner 的子卡片，展示多层级结构。',
  code,
  render: () => {
    const inner = (top: string): HTMLElement =>
      create('antdwc-card', (element) => {
        element.type = 'inner'
        element.title = 'Inner Card title'
        element.styles = {root: {marginTop: top}}
        element.append(slot('extra', create('a', (link) => {
          link.href = '#'
          link.append('More')
        })))
        element.append('Inner Card content')
      })
    return create('antdwc-card', (element) => {
      element.title = 'Card title'
      element.append(inner('0px'), inner('16px'))
    })
  },
}
