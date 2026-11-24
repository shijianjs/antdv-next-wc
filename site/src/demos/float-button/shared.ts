import {create} from '../../dom'
import type {CSSProperties} from 'vue'

export function stage(children: HTMLElement[], className = 'float-button-stage'): HTMLElement {
  return create('div', element => {
    element.className = className
    element.append(...children)
  })
}

export function at(end: number, bottom: number): CSSProperties {
  return {position: 'absolute', insetInlineEnd: `${end}px`, insetBlockEnd: `${bottom}px`}
}

export function note(text: string): HTMLElement {
  return create('p', element => {
    element.className = 'float-button-stage-note'
    element.append(text)
  })
}
