import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const image = create('img', element => {
  element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
  element.alt = 'example'
  element.className = 'card-demo-cover'
})
const card = create('antdwc-card', element => {
  element.styles = {root: {width: '300px'}}
  element.append(slot('cover', image))
  element.actions = ['setting', 'edit']
})
return card`

export const noBodyDebugCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'no-body-debug',
  title: '无 body 卡片',
  description: '只有 cover 与 actions、没有默认内容的边界情况；body 不应留下空白占位。',
  code,
  render: () => {
    const image = create('img', (element) => {
      element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
      element.alt = 'example'
      element.className = 'card-demo-cover'
    })
    return create('antdwc-card', (element) => {
      element.styles = {root: {width: '300px'}}
      element.append(slot('cover', image))
      element.actions = ['setting', 'edit']
    })
  },
}
