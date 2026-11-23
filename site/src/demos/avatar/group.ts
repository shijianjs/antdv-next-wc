import type {DemoDefinition} from '../../docs/demo/types'
import {avatarGroup, avatar, caption, column} from './shared'
import './avatar-demo.css'

const seed = (index: number): string => `https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`

const code = `const seed = index => 'https://api.dicebear.com/7.x/miniavs/svg?seed=' + index

const palette = {
  orange: {backgroundColor: '#f56a00', color: '#fff'},
  green: {backgroundColor: '#87d068', color: '#fff'},
  blue: {backgroundColor: '#1677ff', color: '#fff'},
  peach: {backgroundColor: '#fde3cf', color: '#f56a00'},
}

const avatar = (options = {}) => {
  const element = create('antdwc-avatar')
  if (options.src) element.src = options.src
  if (options.size) element.size = options.size
  if (options.shape) element.shape = options.shape
  if (options.color && palette[options.color]) element.styles = {root: palette[options.color]}
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.label) element.append(options.label)
  return element
}

const group = (children, options = {}) => {
  const element = create('antdwc-avatar-group')
  if (options.size) element.size = options.size
  if (options.shape) element.shape = options.shape
  if (options.max) element.max = options.max
  element.append(...children)
  return element
}

const caption = label => {
  const element = create('div', node => {
    node.className = 'avatar-demo-caption'
  })
  element.append(label)
  return element
}

const column = (...children) => {
  const element = create('div', node => {
    node.className = 'avatar-demo-column'
  })
  element.append(...children)
  return element
}

const output = create('div')
output.append(
  caption('基本组合'),
  group([
    avatar({src: seed(1)}),
    avatar({label: 'K', color: 'orange'}),
    avatar({icon: '\\u{1F464}', color: 'green'}),
    avatar({icon: '\\u2726', color: 'blue'}),
  ]),
)

const maxStyle = {color: '#f56a00', backgroundColor: '#fde3cf'}
const max = {count: 2, style: maxStyle}
const maxPopover = {count: 2, style: {...maxStyle, cursor: 'pointer'}, popover: {trigger: 'click'}}

output.append(
  caption('max.count = 2'),
  group([
    avatar({src: seed(2)}),
    avatar({label: 'K', color: 'orange'}),
    avatar({icon: '\\u{1F464}', color: 'green'}),
    avatar({icon: '\\u2726', color: 'blue'}),
  ], {max}),
  caption('size = large'),
  group([
    avatar({src: seed(3), size: 'large'}),
    avatar({label: 'K', color: 'orange', size: 'large'}),
    avatar({icon: '\\u{1F464}', color: 'green', size: 'large'}),
    avatar({icon: '\\u2726', color: 'blue', size: 'large'}),
  ], {size: 'large', max}),
  caption('max popover 用 click 触发'),
  group([
    avatar({src: seed(2), size: 'large'}),
    avatar({label: 'K', color: 'orange', size: 'large'}),
    avatar({icon: '\\u{1F464}', color: 'green', size: 'large'}),
    avatar({icon: '\\u2726', color: 'blue', size: 'large'}),
  ], {size: 'large', max: maxPopover}),
  caption('方形组合'),
  group([
    avatar({label: 'A', color: 'peach', shape: 'square'}),
    avatar({label: 'K', color: 'orange', shape: 'square'}),
    avatar({icon: '\\u{1F464}', color: 'green', shape: 'square'}),
    avatar({icon: '\\u2726', color: 'blue', shape: 'square'}),
  ], {shape: 'square'}),
)

return column(...output.childNodes)`

export const groupAvatarDemo: DemoDefinition = {
  component: 'avatar',
  slug: 'group',
  title: '头像组合',
  description:
    'AvatarGroup 通过 cloneDefaultChildren 计数每个 light-DOM 头像；styles 由 cloneProps 一并复制。size/shape 的 Vue provide 不能跨自定义元素边界，组内头像按组属性显式重复设置。Tooltip 包裹未放进组内，避免把 Tooltip 宿主当成一个头像。',
  code,
  render: () => {
    const maxStyle = {color: '#f56a00', backgroundColor: '#fde3cf'}
    const max = {count: 2, style: maxStyle}
    const maxPopover = {
      count: 2,
      style: {...maxStyle, cursor: 'pointer'},
      popover: {trigger: 'click'},
    } as const
    const collection = (
      imageSeed: number,
      size?: 'large',
      shape?: 'square',
    ): Array<HTMLElementTagNameMap['antdwc-avatar']> => [
      avatar('', {src: seed(imageSeed), size, shape}),
      avatar('K', {color: 'orange', size, shape}),
      avatar('', {icon: '👤', color: 'green', size, shape}),
      avatar('', {icon: '✦', color: 'blue', size, shape}),
    ]

    return column(
      caption('基本组合'),
      avatarGroup(undefined, undefined, ...collection(1)),
      caption('max.count = 2'),
      avatarGroup(undefined, max, ...collection(2)),
      caption('size = large'),
      avatarGroup('large', max, ...collection(3, 'large')),
      caption('max popover 用 click 触发'),
      avatarGroup('large', maxPopover, ...collection(2, 'large')),
      caption('方形组合'),
      avatarGroup(
        undefined,
        undefined,
        avatar('A', {color: 'peach', shape: 'square'}),
        avatar('K', {color: 'orange', shape: 'square'}),
        avatar('', {icon: '👤', color: 'green', shape: 'square'}),
        avatar('', {icon: '✦', color: 'blue', shape: 'square'}),
      ),
    )
  },
}
