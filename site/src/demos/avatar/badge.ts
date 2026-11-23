import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {avatar, row} from './shared'
import './avatar-demo.css'

const code = `const avatar = create('antdwc-avatar', node => {
  node.shape = 'square'
  node.append(slot('icon', '\\u{1F464}'))
})

const countBadge = create('antdwc-badge', node => {
  node.count = 1
})
countBadge.append(avatar)

const dotAvatar = create('antdwc-avatar', node => {
  node.shape = 'square'
  node.append(slot('icon', '\\u{1F464}'))
})

const dotBadge = create('antdwc-badge', node => {
  node.dot = true
})
dotBadge.append(dotAvatar)

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-row'
  })
  element.append(...children)
  return element
}

return row(countBadge, dotBadge)`

export const badgeAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'badge',
  title: '带徽标',
  description: 'count 与 dot 两种徽标，包在方形头像外。',
  code,
  render: () => {
    const countBadge = create('antdwc-badge')
    countBadge.count = 1
    countBadge.append(avatar('', {shape: 'square', icon: '👤'}))

    const dotBadge = create('antdwc-badge')
    dotBadge.dot = true
    dotBadge.append(avatar('', {shape: 'square', icon: '👤'}))

    return row(countBadge, dotBadge)
  },
}
