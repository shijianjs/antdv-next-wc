import {create} from '../../dom'

export type TabItem = {
  key: string
  label: string
  content: string
  disabled?: boolean
  closable?: boolean
  icon?: () => unknown
}

export function makeItems(count: number, prefix = 'Tab'): TabItem[] {
  return Array.from({length: count}, (_, index) => {
    const key = String(index + 1)
    return {
      key,
      label: `${prefix} ${key}`,
      content: `Content of ${prefix} ${key}`,
    }
  })
}

export function stateLine(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'tabs-demo-state'
    element.textContent = text
  })
}
