import { create } from '../../dom'

/** Controlled rate that writes the update event back to its own `value`. */
export function rate(
  configure?: (element: HTMLElementTagNameMap['antdwc-rate']) => void,
): HTMLElementTagNameMap['antdwc-rate'] {
  return create('antdwc-rate', (element) => {
    element.addEventListener('antdwc-update-value', (event) => {
      element.value = (event as CustomEvent).detail
    })
    configure?.(element)
  })
}

export const rateStack = (gap: 'small' | 'medium' | 'middle' = 'medium') =>
  create('antdwc-flex', (element) => {
    element.vertical = true
    element.align = 'flex-start'
    element.gap = gap
  })
