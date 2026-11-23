import type {SpinProps} from 'antdv-next/dist/spin/index'
import {create} from '../../dom'

export type SpinElement = HTMLElement & SpinProps

export function spin(props: SpinProps = {}, children: Node[] = []): SpinElement {
  return create('antdwc-spin', element => {
    Object.assign(element, props)
    element.append(...children)
  })
}

export function flex(
  children: Node[],
  options: {vertical?: boolean; gap?: 'small' | 'medium' | 'large'; align?: string; wrap?: boolean} = {},
  className = 'spin-stack',
): HTMLElement {
  return create('antdwc-flex', element => {
    element.className = className
    if (options.vertical !== undefined) element.vertical = options.vertical
    if (options.gap) element.gap = options.gap
    if (options.align) element.align = options.align
    if (options.wrap !== undefined) element.wrap = options.wrap
    element.append(...children)
  })
}

export function row(children: Node[]): HTMLElement {
  return flex(children, {gap: 'medium', align: 'center', wrap: true}, 'spin-row')
}

export function box(text = ''): HTMLDivElement {
  const element = document.createElement('div')
  element.className = 'spin-box'
  element.textContent = text
  return element
}

export function alert(): HTMLElement {
  return create('antdwc-alert', element => {
    element.title = 'Alert message title'
    element.description = 'Further details about the context of this alert.'
    element.type = 'info'
  })
}

export function caption(text: string): HTMLSpanElement {
  const element = document.createElement('span')
  element.className = 'spin-caption'
  element.textContent = text
  return element
}
