import {create, slot} from '../../dom'

export function secondary(text: string): HTMLElement {
  return create('antdwc-typography-text', (element) => {
    element.type = 'secondary'
    element.append(text)
  })
}

export function beamCard(title: string, body: string | HTMLElement, extra?: HTMLElement): HTMLElement {
  return create('antdwc-card', (element) => {
    element.title = title
    element.append(body)
    if (extra) element.append(slot('extra', extra))
  })
}

export function filledTag(text: string, color?: string): HTMLElement {
  return create('antdwc-tag', (element) => {
    element.variant = 'filled'
    if (color) element.color = color
    element.append(text)
  })
}
