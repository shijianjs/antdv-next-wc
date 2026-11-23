import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, row} from './shared'
import './badge-demo.css'

const code = `const avatar = () => create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
const make = (count, overflowCount) => create('antdwc-badge', element => {
  element.count = count
  if (overflowCount) element.overflowCount = overflowCount
  element.append(avatar())
})
const wrap = create('div', element => {
  element.className = 'badge-row'
})
wrap.append(make(99), make(100), make(99, 10), make(1000, 999))
return wrap`

function render(): HTMLElement {
  return row([
    badge(avatar(), {count: 99}),
    badge(avatar(), {count: 100}),
    badge(avatar(), {count: 99, overflowCount: 10}),
    badge(avatar(), {count: 1000, overflowCount: 999}),
  ])
}

export const overflowBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'overflow',
  title: '封顶数字',
  description: '默认 `overflowCount=99`：100 显示 `99+`；自定义 10 让 99 变 `10+`，999 让 1000 变 `999+`。',
  code,
  render,
}
