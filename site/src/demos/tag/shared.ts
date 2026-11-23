import {create, slot} from '../../dom'

type TagElement = HTMLElementTagNameMap['antdwc-tag']
type CheckableTagElement = HTMLElementTagNameMap['antdwc-checkable-tag']
type CheckableTagGroupElement = HTMLElementTagNameMap['antdwc-checkable-tag-group']

export interface TagOptions {
  color?: string
  variant?: 'filled' | 'solid' | 'outlined'
  closable?: boolean | Record<string, string>
  disabled?: boolean
  href?: string
  icon?: Node | string
  closeIcon?: Node | string
  onClick?: (event: MouseEvent) => void
  onClose?: (event: Event) => void
}

/** Every demo goes through this; the code string repeats the same calls. */
export function tag(label: string, options: TagOptions = {}): TagElement {
  const element = create('antdwc-tag')
  if (options.color) element.color = options.color
  if (options.variant) element.variant = options.variant
  if (options.closable !== undefined) element.closable = options.closable
  if (options.disabled) element.disabled = true
  if (options.href) element.href = options.href
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.closeIcon !== undefined) element.append(slot('closeIcon', options.closeIcon))
  if (options.onClick) element.addEventListener('click', options.onClick)
  if (options.onClose) element.addEventListener('antdwc-close', options.onClose)
  element.append(label)
  return element
}

export interface CheckableOptions {
  checked?: boolean
  disabled?: boolean
  icon?: Node | string
  onChange?: (checked: boolean) => void
}

export function checkableTag(label: string, options: CheckableOptions = {}): CheckableTagElement {
  const element = create('antdwc-checkable-tag')
  element.checked = Boolean(options.checked)
  if (options.disabled) element.disabled = true
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.onChange) {
    element.addEventListener('antdwc-change', event => {
      element.checked = Boolean((event as CustomEvent<boolean>).detail)
      options.onChange?.(Boolean((event as CustomEvent<boolean>).detail))
    })
  }
  element.append(label)
  return element
}

export function checkableGroup(
  options: Array<string | number | {value: string | number; label: string; disabled?: boolean}>,
  configure?: (element: CheckableTagGroupElement) => void,
): CheckableTagGroupElement {
  const element = create('antdwc-checkable-tag-group')
  element.options = options
  configure?.(element)
  return element
}

export function row(...children: Array<Node | string>): HTMLElement {
  const element = create('div', node => {
    node.className = 'tag-demo-row'
  })
  element.append(...children)
  return element
}

export function column(...children: Array<Node | string>): HTMLElement {
  const element = create('div', node => {
    node.className = 'tag-demo-column'
  })
  element.append(...children)
  return element
}

/** Thin heading used where the official demo uses a divider. */
export function caption(label: string): HTMLElement {
  const element = create('div', node => {
    node.className = 'tag-demo-caption'
  })
  element.append(label)
  return element
}

export function createFormRow(label: string, control: Node | string): HTMLElement {
  const row = create('div', node => {
    node.className = 'tag-demo-form-row'
  })
  const labelNode = create('div', node => {
    node.className = 'tag-demo-form-label'
  })
  labelNode.append(label)
  const value = create('div', node => {
    node.className = 'tag-demo-form-control'
  })
  value.append(control)
  row.append(labelNode, value)
  return row
}
