import {h} from 'vue'
import {create} from '../../dom'

// Menu's item union is discriminated on `type`; a demo model would fight it.
// Items are validated by the site runtime instead of duplicating the internal union.
export type MenuItemModel = any

export type MenuElement = HTMLElementTagNameMap['antdwc-menu']

/** A text glyph stands in for `@antdv-next/icons`, which the site does not depend on. */
export function glyph(char: string, color = '#1677ff') {
  return h('span', {className: 'menu-demo-glyph', style: {color}, 'aria-hidden': 'true'}, char)
}

export function stateLine(text = 'ready'): HTMLElement {
  return create('div', (element) => {
    element.className = 'menu-demo-state'
    element.textContent = text
  })
}

export function actionButton(
  label: string,
  onClick: () => void,
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    if (type) element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

export function toggle(
  checked: boolean,
  checkedChildren: string,
  unCheckedChildren: string,
): HTMLElementTagNameMap['antdwc-switch'] {
  return create('antdwc-switch', (element) => {
    element.checked = checked
    element.checkedChildren = checkedChildren
    element.unCheckedChildren = unCheckedChildren
  })
}

export function labelled(control: HTMLElement, label: string): HTMLElement {
  return create('span', (element) => {
    element.className = 'menu-demo-control'
    element.append(control, create('span', (text) => {
      text.textContent = label
    }))
  })
}

export function controls(...children: HTMLElement[]): HTMLElement {
  return create('div', (element) => {
    element.className = 'menu-demo-controls'
    element.append(...children)
  })
}

export function menuShell(...children: Array<Node | string>): HTMLElement {
  return create('div', (element) => {
    element.className = 'menu-demo-shell'
    element.append(...children)
  })
}

export function menu(width = '256px', configure?: (element: MenuElement) => void): MenuElement {
  return create('antdwc-menu', (element) => {
    element.styles = {root: {width}}
    configure?.(element)
  })
}
