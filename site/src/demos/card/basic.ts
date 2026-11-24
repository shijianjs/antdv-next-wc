import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const make = (size, title) => create('antdwc-card', element => {
  element.title = title
  element.size = size
  element.styles = {root: {width: '300px'}}
  element.append(slot('extra', create('a', link => { link.href = '#'; link.append('More') })))
  element.append(create('div', line => { line.append('Card content') }))
  element.append(create('div', line => { line.append('Card content') }))
  element.append(create('div', line => { line.append('Card content') }))
})
const stack = create('div', element => { element.className = 'card-demo-stack' })
stack.append(make('medium', 'Default size card'), make('small', 'Small size card'))
return stack`

export const basicCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'basic',
  title: '基础卡片',
  description: '包含标题、内容与右上角 extra；同一组对照 medium / small 两种尺寸。',
  code,
  render: () => {
    const make = (size: string, title: string): HTMLElement =>
      create('antdwc-card', (element) => {
        element.title = title
        element.size = size as 'small' | 'medium'
        element.styles = {root: {width: '300px'}}
        element.append(slot('extra', create('a', (link) => {
          link.href = '#'
          link.append('More')
        })))
        for (let index = 0; index < 3; index += 1) {
          element.append(create('div', (line) => {
            line.append('Card content')
          }))
        }
      })
    const stack = create('div', (element) => {
      element.className = 'card-demo-stack'
    })
    stack.append(make('medium', 'Default size card'), make('small', 'Small size card'))
    return stack
  },
}
