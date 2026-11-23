import type {BadgeProps, BadgeRibbonProps} from 'antdv-next/dist/badge/index'
import {create} from '../../dom'

export function avatar(text = 'A'): HTMLElement {
  return create('antdwc-avatar', element => {
    element.shape = 'square'
    element.size = 'large'
    element.append(text)
  })
}

export function badge(child: Node | null, props: BadgeProps = {}): HTMLElement & BadgeProps {
  return create('antdwc-badge', element => {
    Object.assign(element, props)
    if (child) element.append(child)
  })
}

export function ribbon(child: Node, props: BadgeRibbonProps): HTMLElement & BadgeRibbonProps {
  return create('antdwc-badge-ribbon', element => {
    Object.assign(element, props)
    element.append(child)
  })
}

export function card(title: string, body: string): HTMLElement {
  return create('antdwc-card', element => {
    element.title = title
    element.size = 'small'
    element.append(body)
  })
}

export function stack(children: Node[], className = 'badge-stack'): HTMLDivElement {
  const element = document.createElement('div')
  element.className = className
  element.append(...children)
  return element
}

export function row(children: Node[], className = 'badge-row'): HTMLDivElement {
  return stack(children, className)
}

export function divider(text: string): HTMLElement {
  return create('antdwc-divider', element => {
    element.titlePlacement = 'start'
    element.append(text)
  })
}
