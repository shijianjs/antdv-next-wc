import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, row} from './shared'
import './badge-demo.css'

const code = `const avatar = () => create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})

const makeBadge = (child, props = {}) => create('antdwc-badge', element => {
  Object.assign(element, props)
  if (child) element.append(child)
})

const first = makeBadge(avatar(), {count: 5})
const second = makeBadge(avatar(), {count: 0, showZero: true})
const third = makeBadge(avatar(), {count: '★'})

const wrap = create('div', element => {
  element.className = 'badge-row'
})
wrap.append(first, second, third)
return wrap`

function render(): HTMLElement {
  const first = badge(avatar(), {count: 5})
  const second = badge(avatar(), {count: 0, showZero: true})
  const third = badge(avatar(), {count: '★'})
  return row([first, second, third])
}

export const basicBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'basic',
  title: '基础徽标',
  description: '`count` 叠在头像右上；`count=0` 默认隐藏，`showZero` 强制显示；第三例用字符 `★` 替代未包装的图标作为 count。',
  code,
  render,
}
