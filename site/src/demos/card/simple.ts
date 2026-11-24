import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `return create('antdwc-card', element => {
  element.styles = {root: {width: '300px'}}
  element.append(create('div', line => { line.append('Card content') }))
  element.append(create('div', line => { line.append('Card content') }))
  element.append(create('div', line => { line.append('Card content') }))
})`

export const simpleCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'simple',
  title: '简洁卡片',
  description: '只包含内容区域，没有标题、extra 与操作区。',
  code,
  render: () => create('antdwc-card', (element) => {
    element.styles = {root: {width: '300px'}}
    for (let index = 0; index < 3; index += 1) {
      element.append(create('div', (line) => {
        line.append('Card content')
      }))
    }
  }),
}
