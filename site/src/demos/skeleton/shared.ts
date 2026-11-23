import {create} from '../../dom'

export function skeleton(configure?: (element: HTMLElement) => void): HTMLElement {
  return create('antdwc-skeleton', configure)
}
