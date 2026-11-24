import type {MenuProps} from 'antdv-next/dist/menu/menu'
import { create } from '../../dom'

type MenuItems = NonNullable<MenuProps['items']>

export const basicItems: MenuItems = [
  {key: '1', label: '1st menu item'},
  {key: '2', label: '2nd menu item'},
  {key: '3', label: '3rd menu item'},
  {key: '4', label: '4th menu item', disabled: true},
  {type: 'divider'},
  {key: '5', label: 'danger menu item', danger: true},
]

export const placementItems: MenuItems = [
  {key: '1', label: '1st menu item'},
  {key: '2', label: '2nd menu item'},
  {key: '3', label: '3rd menu item'},
]

export function stateLine(text = '尚未触发事件'): HTMLElement {
  return create('div', (element) => {
    element.className = 'dropdown-demo-state'
    element.textContent = text
  })
}

export function triggerButton(
  label: string,
  configure?: (element: HTMLElementTagNameMap['antdwc-button']) => void,
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    element.textContent = label
    configure?.(element)
  })
}

export function textTrigger(label: string): HTMLSpanElement {
  return create('span', (element) => {
    element.className = 'dropdown-demo-trigger'
    element.textContent = label
  })
}
