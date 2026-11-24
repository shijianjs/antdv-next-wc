import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const cover = create('img', image => {
  image.src = 'https://gw.alipayobjects.com/zos/rmsportal/QBnOOoLaAfKPirc.png'
  image.alt = 'example'
  image.className = 'card-demo-cover'
  image.draggable = false
})
const meta = create('antdwc-card-meta', element => {
  element.title = 'Europe Street beat'
  element.description = 'www.instagram.com'
})
return create('antdwc-card', element => {
  element.hoverable = true
  element.variant = 'borderless'
  element.styles = {root: {width: '240px'}}
  element.append(slot('cover', cover))
  element.append(meta)
})`

export const flexibleContentCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'flexible-content',
  title: '更灵活的内容',
  description: 'cover 放封面图，正文用 card-meta 组织标题与描述。',
  code,
  render: () => {
    const cover = create('img', (image) => {
      image.src = 'https://gw.alipayobjects.com/zos/rmsportal/QBnOOoLaAfKPirc.png'
      image.alt = 'example'
      image.className = 'card-demo-cover'
      image.draggable = false
    })
    const meta = create('antdwc-card-meta', (element) => {
      element.title = 'Europe Street beat'
      element.description = 'www.instagram.com'
    })
    return create('antdwc-card', (element) => {
      element.hoverable = true
      element.variant = 'borderless'
      element.styles = {root: {width: '240px'}}
      element.append(slot('cover', cover))
      element.append(meta)
    })
  },
}
