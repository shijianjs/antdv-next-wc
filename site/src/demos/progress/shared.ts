import type {ProgressProps} from 'antdv-next/dist/progress/index'
import {create} from '../../dom'

export type ProgressElement = HTMLElement & ProgressProps

export function progress(props: ProgressProps = {}): ProgressElement {
  return create('antdwc-progress', element => {
    Object.assign(element, props)
  })
}

export function flex(
  children: Node[],
  options: {vertical?: boolean; gap?: 'small' | 'medium' | 'large'; align?: string; wrap?: boolean} = {},
  className = 'progress-stack',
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

export function row(children: Node[], className = 'progress-row'): HTMLElement {
  return flex(children, {wrap: true, gap: 'small', align: 'center'}, className)
}

export function stack(children: Node[]): HTMLElement {
  return flex(children, {vertical: true, gap: 'small'}, 'progress-stack')
}

export function caption(text: string): HTMLDivElement {
  const element = document.createElement('div')
  element.className = 'progress-caption'
  element.textContent = text
  return element
}

export function note(text: string): HTMLDivElement {
  const element = document.createElement('div')
  element.className = 'progress-note'
  element.textContent = text
  return element
}
