import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge} from './shared'
import './badge-demo.css'

const code = `const avatar = create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
return create('antdwc-badge', element => {
  element.count = 5
  element.styles = {
    root: {padding: '4px', background: '#f0f5ff', borderRadius: '8px'},
    indicator: {background: '#2f54eb', boxShadow: '0 0 0 1px #fff'},
  }
  element.append(avatar)
})`

function render(): HTMLElement {
  return badge(avatar(), {
    count: 5,
    styles: {
      root: {padding: '4px', background: '#f0f5ff', borderRadius: '8px'},
      indicator: {background: '#2f54eb', boxShadow: '0 0 0 1px #fff'},
    },
  })
}

export const semanticBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: '_semantic',
  title: '语义结构',
  description: 'Badge 的语义槽是 `root` 与 `indicator`：root 包住子元素，indicator 是计数点。用 `styles` 直接改背景 / 圆角 / 阴影。',
  code,
  render,
}
