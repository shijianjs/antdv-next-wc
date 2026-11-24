import {create} from '../../dom'

export function stack(children: HTMLElement[]): HTMLElement {
  return create('div', element => {
    element.className = 'pagination-stack'
    element.append(...children)
  })
}

export function status(initial: string): HTMLElement {
  return create('div', element => {
    element.className = 'pagination-status'
    element.append(initial)
  })
}
