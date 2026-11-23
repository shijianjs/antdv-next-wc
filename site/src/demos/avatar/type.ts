import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {avatar, row} from './shared'
import './avatar-demo.css'

const url = 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'

function imageAvatar(): HTMLElementTagNameMap['antdwc-avatar'] {
  const image = create('img')
  image.src = url
  image.alt = 'avatar'
  image.draggable = false
  return avatar('', {srcSlot: image})
}

const code = `const url = '${url}'
const palette = {
  peach: {backgroundColor: '#fde3cf', color: '#f56a00'},
  green: {backgroundColor: '#87d068', color: '#fff'},
}

const avatar = (options = {}) => {
  const element = create('antdwc-avatar')
  if (options.size !== undefined) element.size = options.size
  if (options.src) element.src = options.src
  if (options.color && palette[options.color]) element.styles = {root: palette[options.color]}
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.srcSlot) element.append(slot('src', options.srcSlot))
  if (options.label) element.append(options.label)
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-row'
  })
  element.append(...children)
  return element
}

const image = create('img')
image.src = url
image.alt = 'avatar'
image.draggable = false

return row(
  avatar({icon: '\\u{1F464}'}),
  avatar({label: 'U'}),
  avatar({size: 40, label: 'USER'}),
  avatar({src: url}),
  avatar({srcSlot: image}),
  avatar({label: 'U', color: 'peach'}),
  avatar({icon: '\\u{1F464}', color: 'green'}),
)`

export const typeAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'type',
  title: '类型',
  description: '图片、Icon、字符三种类型；字符与 Icon 的背景色通过 wrapper 的 styles.root 落到 Avatar 根节点。',
  code,
  render: () => {
    const peach = avatar('U', {color: 'peach'})
    const green = avatar('', {color: 'green', icon: '👤'})
    return row(
      avatar('', {icon: '👤'}),
      avatar('U'),
      avatar('USER', {size: 40}),
      avatar('', {src: url}),
      imageAvatar(),
      peach,
      green,
    )
  },
}
