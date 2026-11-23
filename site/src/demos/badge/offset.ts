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
  element.offset = [10, 10]
  element.append(avatar)
})`

function render(): HTMLElement {
  return badge(avatar(), {count: 5, offset: [10, 10]})
}

export const offsetBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'offset',
  title: '位置偏移',
  description: '`offset=[left, top]` 以像素为单位相对默认位置偏移，这里同时右移、下移 10px。',
  code,
  render,
}
