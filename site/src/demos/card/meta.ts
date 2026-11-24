import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const cover = create('img', image => {
  image.src = 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'
  image.alt = 'example'
  image.className = 'card-demo-cover'
  image.draggable = false
})
const avatar = create('antdwc-avatar', element => {
  element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
})
const meta = create('antdwc-card-meta', element => {
  element.title = 'Card title'
  element.description = 'This is the description'
  element.append(slot('avatar', avatar))
})
const card = create('antdwc-card', element => {
  element.styles = {root: {width: '300px'}}
  element.append(slot('cover', cover))
  element.actions = ['⚙', '✎', '⋯']
  element.append(meta)
})
return card`

export const metaCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'meta',
  title: '卡片元信息',
  description: 'cover + avatar + title + description 的完整元信息卡片。',
  code,
  render: () => {
    const cover = create('img', (image) => {
      image.src = 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'
      image.alt = 'example'
      image.className = 'card-demo-cover'
      image.draggable = false
    })
    const avatar = create('antdwc-avatar', (element) => {
      element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
    })
    const meta = create('antdwc-card-meta', (element) => {
      element.title = 'Card title'
      element.description = 'This is the description'
      element.append(slot('avatar', avatar))
    })
    return create('antdwc-card', (element) => {
      element.styles = {root: {width: '300px'}}
      element.append(slot('cover', cover))
      element.actions = ['⚙', '✎', '⋯']
      element.append(meta)
    })
  },
}
