import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, row} from './shared'
import './badge-demo.css'

const code = `const avatar = create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
const link = create('a', element => {
  element.href = '#'
  element.className = 'badge-inline-link'
  element.append('Link something')
})
const first = create('antdwc-badge', element => {
  element.dot = true
  element.append('●')
})
const second = create('antdwc-badge', element => {
  element.dot = true
  element.append(link)
})
const wrap = create('div', element => {
  element.className = 'badge-row'
})
wrap.append(first, second)
return wrap`

function render(): HTMLElement {
  const iconPlaceholder = document.createElement('span')
  iconPlaceholder.className = 'badge-icon-placeholder'
  iconPlaceholder.textContent = '●'
  const link = document.createElement('a')
  link.href = '#'
  link.className = 'badge-inline-link'
  link.textContent = 'Link something'
  return row([
    badge(iconPlaceholder, {dot: true}),
    badge(link, {dot: true}),
  ])
}

export const dotBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'dot',
  title: '红点',
  description: '`dot` 只显示红点不显示数字；第一例用 `●` 字符占位未包装的通知图标，第二例演示包裹普通 `<a>`。',
  code,
  render,
}
