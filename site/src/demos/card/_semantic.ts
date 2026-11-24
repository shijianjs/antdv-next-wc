import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const classes = {
  root: 'card-semantic-root', header: 'card-semantic-header', title: 'card-semantic-title',
  extra: 'card-semantic-extra', cover: 'card-semantic-cover', body: 'card-semantic-body',
  actions: 'card-semantic-actions',
}
const styles = {
  root: {width: '300px', border: '1px dashed #91caff', borderRadius: '8px'},
  header: {background: '#e6f4ff'},
  title: {color: '#1677ff'},
  extra: {color: '#52c41a'},
  cover: {background: '#fff7e6'},
  body: {background: '#f6ffed'},
  actions: {background: '#f9f0ff'},
}
const avatar = create('antdwc-avatar', node => {
  node.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
})
const meta = create('antdwc-card-meta', element => {
  element.title = 'Card Meta title'
  element.description = 'This is the description'
  element.append(slot('avatar', avatar))
})
const cover = create('img', image => {
  image.src = 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'
  image.alt = 'example'
  image.className = 'card-demo-cover'
})
const card = create('antdwc-card', element => {
  element.title = 'Card title'
  element.extra = 'More'
  element.classes = classes
  element.styles = styles
  element.actions = ['⚙', '✎', '⋯']
  element.append(slot('cover', cover))
  element.append(meta)
})
return card`

export const semanticCardDemo: DemoDefinition = {
  component: 'card',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / header / title / extra / cover / body / actions 七段都带 class 与 styles，逐段上色验证落点。',
  code,
  render: () => {
    const classes = {
      root: 'card-semantic-root', header: 'card-semantic-header', title: 'card-semantic-title',
      extra: 'card-semantic-extra', cover: 'card-semantic-cover', body: 'card-semantic-body',
      actions: 'card-semantic-actions',
    }
    const styles = {
      root: {width: '300px', border: '1px dashed #91caff', borderRadius: '8px'},
      header: {background: '#e6f4ff'},
      title: {color: '#1677ff'},
      extra: {color: '#52c41a'},
      cover: {background: '#fff7e6'},
      body: {background: '#f6ffed'},
      actions: {background: '#f9f0ff'},
    }
    const avatar = create('antdwc-avatar', (node) => {
      node.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
    })
    const meta = create('antdwc-card-meta', (element) => {
      element.title = 'Card Meta title'
      element.description = 'This is the description'
      element.append(slot('avatar', avatar))
    })
    const cover = create('img', (image) => {
      image.src = 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'
      image.alt = 'example'
      image.className = 'card-demo-cover'
    })
    return create('antdwc-card', (element) => {
      element.title = 'Card title'
      element.extra = 'More'
      element.classes = classes
      element.styles = styles
      element.actions = ['⚙', '✎', '⋯']
      element.append(slot('cover', cover))
      element.append(meta)
    })
  },
}
