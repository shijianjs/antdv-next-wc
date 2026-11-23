import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, row} from './shared'
import './badge-demo.css'

const code = `const avatar = () => create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
const wrap = create('div', element => {
  element.className = 'badge-row'
})
wrap.append(
  create('antdwc-badge', element => {
    element.size = 'medium'
    element.count = 5
    element.append(avatar())
  }),
  create('antdwc-badge', element => {
    element.size = 'small'
    element.count = 5
    element.append(avatar())
  }),
)
return wrap`

function render(): HTMLElement {
  return row([
    badge(avatar(), {size: 'medium', count: 5}),
    badge(avatar(), {size: 'small', count: 5}),
  ])
}

export const sizeBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'size',
  title: '徽标大小',
  description: '有数字徽标支持 `size="medium"` 与 `"small"`；点状与状态徽标不受这个尺寸影响。',
  code,
  render,
}
