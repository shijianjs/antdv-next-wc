import {create, slot} from '../../dom'

type AvatarElement = HTMLElementTagNameMap['antdwc-avatar']
type AvatarGroupElement = HTMLElementTagNameMap['antdwc-avatar-group']

const palette: Record<string, {backgroundColor: string; color: string}> = {
  orange: {backgroundColor: '#f56a00', color: '#fff'},
  purple: {backgroundColor: '#7265e6', color: '#fff'},
  gold: {backgroundColor: '#ffbf00', color: '#fff'},
  cyan: {backgroundColor: '#00a2ae', color: '#fff'},
  red: {backgroundColor: '#f56a00', color: '#fff'},
  green: {backgroundColor: '#87d068', color: '#fff'},
  blue: {backgroundColor: '#1677ff', color: '#fff'},
  peach: {backgroundColor: '#fde3cf', color: '#f56a00'},
  white: {backgroundColor: '#fff', color: 'rgb(0 0 0 / 0.88)'},
}

export interface AvatarOptions {
  size?: number | 'large' | 'medium' | 'small' | Record<string, number>
  shape?: 'circle' | 'square'
  gap?: number
  src?: string
  color?: string
  icon?: Node | string
  srcSlot?: Node
  onClick?: (event: MouseEvent) => void
}

export function avatar(label: string, options: AvatarOptions = {}): AvatarElement {
  const element = create('antdwc-avatar')
  if (options.size !== undefined) element.size = options.size
  if (options.shape) element.shape = options.shape
  if (options.gap !== undefined) element.gap = options.gap
  if (options.src) element.src = options.src
  if (options.color && palette[options.color]) element.styles = {root: palette[options.color]}
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.srcSlot) element.append(slot('src', options.srcSlot))
  if (options.onClick) element.addEventListener('click', options.onClick)
  if (label) element.append(label)
  return element
}

export function avatarGroup(
  size: AvatarGroupElement['size'] | undefined,
  max: AvatarGroupElement['max'] | undefined,
  ...children: Array<Node | string>
): AvatarGroupElement {
  const element = create('antdwc-avatar-group')
  if (size !== undefined) element.size = size
  if (max !== undefined) element.max = max
  element.append(...children)
  return element
}

export function row(...children: Array<Node | string>): HTMLElement {
  const element = create('div', node => {
    node.className = 'avatar-demo-row'
  })
  element.append(...children)
  return element
}

export function column(...children: Array<Node | string>): HTMLElement {
  const element = create('div', node => {
    node.className = 'avatar-demo-column'
  })
  element.append(...children)
  return element
}

export function caption(label: string): HTMLElement {
  const element = create('div', node => {
    node.className = 'avatar-demo-caption'
  })
  element.append(label)
  return element
}
