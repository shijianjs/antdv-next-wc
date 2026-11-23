import { create, slot } from '../../dom'

/** Alert's `title` is a slot name, not the native `HTMLElement.title` property. */
export function alertWithTitle(
  title: string,
  configure?: (element: HTMLElementTagNameMap['antdwc-alert']) => void,
): HTMLElementTagNameMap['antdwc-alert'] {
  return create('antdwc-alert', (element) => {
    configure?.(element)
    element.append(slot('title', title))
  })
}

export function alertStack(): HTMLElementTagNameMap['antdwc-flex'] {
  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.className = 'alert-demo-stack'
  })
}

export function smileyIcon(): HTMLElement {
  return create('span', (element) => {
    element.className = 'alert-demo-smiley'
  })
}
