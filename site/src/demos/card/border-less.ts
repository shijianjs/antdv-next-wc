import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const stage = create('div', element => { element.className = 'card-demo-stage' })
const card = create('antdwc-card', element => {
  element.title = 'Card title'
  element.variant = 'borderless'
  element.styles = {root: {width: '300px'}}
  element.append(create('div', line => { line.append('Card content') }))
  element.append(create('div', line => { line.append('Card content') }))
  element.append(create('div', line => { line.append('Card content') }))
})
stage.append(card)
return stage`

export const borderLessCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'border-less',
  title: '无边框',
  description: '灰色背景上的 variant=borderless 卡片，对比默认描边卡片。',
  code,
  render: () => {
    const stage = create('div', (element) => {
      element.className = 'card-demo-stage'
    })
    stage.append(create('antdwc-card', (element) => {
      element.title = 'Card title'
      element.variant = 'borderless'
      element.styles = {root: {width: '300px'}}
      for (let index = 0; index < 3; index += 1) {
        element.append(create('div', (line) => {
          line.append('Card content')
        }))
      }
    }))
    return stage
  },
}
