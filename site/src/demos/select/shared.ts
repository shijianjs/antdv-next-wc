import {create} from '../../dom'

export interface DemoOption {
  value: string
  label: string
  disabled?: boolean
  [key: string]: unknown
}

/** The 26 two-character values shared by the upstream size / multiple / tags demos. */
export const options26: DemoOption[] = Array.from({length: 26}, (_, index) => {
  const value = (index + 10).toString(36) + (index + 10)
  return {value, label: value}
})

export const people: DemoOption[] = [
  {value: 'jack', label: 'Jack'},
  {value: 'lucy', label: 'Lucy'},
  {value: 'tom', label: 'Tom'},
]

export const countries: DemoOption[] = [
  {value: 'china', label: 'China', emoji: '🇨🇳', desc: 'China (中国)'},
  {value: 'usa', label: 'USA', emoji: '🇺🇸', desc: 'USA (美国)'},
  {value: 'japan', label: 'Japan', emoji: '🇯🇵', desc: 'Japan (日本)'},
  {value: 'korea', label: 'Korea', emoji: '🇰🇷', desc: 'Korea (韩国)'},
]

/** One-line status text under a demo. */
export function stateLine(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'select-demo-state'
    element.textContent = text
  })
}

/** A full-width select wired to a status line. */
export function selectWithState(
  element: HTMLElementTagNameMap['antdwc-select'],
  state: HTMLElement,
  format: (detail: unknown) => string = detail => JSON.stringify(detail),
): HTMLElementTagNameMap['antdwc-select'] {
  element.style.width = '100%'
  element.addEventListener('antdwc-change', (event) => {
    state.textContent = `value: ${format((event as CustomEvent).detail)}`
  })
  return element
}

export function stack(...children: HTMLElement[]): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.align = 'stretch'
    element.append(...children)
  })
}

export function row(...children: HTMLElement[]): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'small'
    element.align = 'center'
    element.wrap = true
    element.append(...children)
  })
}

export function label(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'select-demo-label'
    element.textContent = text
  })
}

export function changeText(detail: unknown): string {
  if (Array.isArray(detail)) return JSON.stringify(detail)
  if (detail && typeof detail === 'object' && 'value' in detail) {
    return JSON.stringify(detail)
  }
  return String(detail)
}
