import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const make = hoverable => create('antdwc-card-grid', element => {
  element.hoverable = hoverable
  element.className = 'card-demo-grid'
  element.append('Content')
})
return create('antdwc-card', element => {
  element.title = 'Card Title'
  element.append(make(true), make(false))
  for (let index = 0; index < 5; index += 1) element.append(make(true))
})`

export const gridCardCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'grid-card',
  title: '网格型卡片',
  description: 'card-grid 以 25% 宽度铺成四列；第二格关闭 hoverable。',
  code,
  render: () => {
    const make = (hoverable: boolean): HTMLElement =>
      create('antdwc-card-grid', (element) => {
        element.hoverable = hoverable
        element.className = 'card-demo-grid'
        element.append('Content')
      })
    return create('antdwc-card', (element) => {
      element.title = 'Card Title'
      element.append(make(true), make(false))
      for (let index = 0; index < 5; index += 1) element.append(make(true))
    })
  },
}
