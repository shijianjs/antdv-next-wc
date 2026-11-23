import { create, slot } from '../../dom'

export type Placement =
  | 'topLeft'
  | 'top'
  | 'topRight'
  | 'leftTop'
  | 'left'
  | 'leftBottom'
  | 'rightTop'
  | 'right'
  | 'rightBottom'
  | 'bottomLeft'
  | 'bottom'
  | 'bottomRight'

export const placements: Placement[] = [
  'topLeft',
  'top',
  'topRight',
  'leftTop',
  'left',
  'leftBottom',
  'rightTop',
  'right',
  'rightBottom',
  'bottomLeft',
  'bottom',
  'bottomRight',
]

export function body(): HTMLElement {
  const wrapper = create('div')
  wrapper.append(create('p', (line) => line.append('Content')), create('p', (line) => line.append('Content')))
  return wrapper
}

/** Build a popover whose default slot is a button and whose body is `contentNode`. */
export function popover(options: {
  label: string
  placement?: Placement
  content?: Node | string
  title?: string
  open?: boolean
  arrow?: boolean | { pointAtCenter: boolean }
}): HTMLElement {
  const trigger = create('antdwc-button', (button) => {
    button.className = 'popover-demo-button'
    button.append(options.label)
  })
  const element = create('antdwc-popover', (popoverElement) => {
    if (options.placement) popoverElement.placement = options.placement
    if (options.open !== undefined) popoverElement.open = options.open
    if (options.arrow !== undefined) popoverElement.arrow = options.arrow
  })
  element.append(slot('title', options.title ?? 'Title'))
  if (options.content !== undefined) element.append(slot('content', options.content))
  element.append(trigger)
  return element
}

export function grid(...items: HTMLElement[]): HTMLElement {
  return create('div', (element) => {
    element.className = 'popover-demo-grid'
    element.append(...items)
  })
}
