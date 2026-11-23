import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge} from './shared'
import './badge-demo.css'

const code = `const avatar = create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
const link = create('a', element => {
  element.href = '#'
})
link.append(create('antdwc-badge', element => {
  element.count = 5
  element.append(avatar)
}))
return link`

function render(): HTMLElement {
  const link = document.createElement('a')
  link.href = '#'
  link.append(badge(avatar(), {count: 5}))
  return link
}

export const linkBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'link',
  title: '可点击徽标',
  description: '把 Badge 包在 `<a>` 外层即可点击；Badge 宿主本身保持 `inline-block`，不承担链接语义。',
  code,
  render,
}
