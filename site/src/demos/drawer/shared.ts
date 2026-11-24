import { create, slot } from '../../dom'

export type DrawerElement = HTMLElementTagNameMap['antdwc-drawer']
export type DrawerPlacement = 'top' | 'right' | 'bottom' | 'left'

export const contents = ['Some contents...', 'Some contents...', 'Some contents...']

export function paragraphs(lines = contents): HTMLParagraphElement[] {
  return lines.map(text =>
    create('p', (element) => {
      element.textContent = text
    }),
  )
}

export function stateLine(text = '尚未触发事件'): HTMLElement {
  return create('div', (element) => {
    element.className = 'drawer-demo-state'
    element.textContent = text
  })
}

export function actionButton(
  label: string,
  onClick: () => void,
  type?: 'primary' | 'default' | 'link' | 'text',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    if (type) element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

/**
 * Drawer is controlled: its own `open` prop does not change by itself. Every
 * demo mirrors the update/close events back into the host so mask and close
 * button clicks stay in sync.
 */
export function bindOpen(drawer: DrawerElement, onChange?: (open: boolean) => void): DrawerElement {
  const apply = (open: boolean) => {
    drawer.open = open
    onChange?.(open)
  }
  drawer.addEventListener('antdwc-update-open', (event) => {
    apply(Boolean((event as CustomEvent).detail))
  })
  drawer.addEventListener('antdwc-close', () => apply(false))
  return drawer
}

export function drawer(title: string, configure?: (element: DrawerElement) => void): DrawerElement {
  const element = create('antdwc-drawer', (node) => {
    node.title = title
    node.placement = 'right'
    configure?.(node)
  })
  return bindOpen(element)
}

export function placementControls(
  drawerElement: DrawerElement,
  initial: DrawerPlacement = 'left',
  onSelect?: (placement: DrawerPlacement) => void,
): HTMLElement {
  const placements: DrawerPlacement[] = ['top', 'right', 'bottom', 'left']
  const buttons: HTMLElementTagNameMap['antdwc-button'][] = []
  for (const placement of placements) {
    buttons.push(create('antdwc-button', (element) => {
      element.textContent = placement
      element.type = placement === initial ? 'primary' : 'default'
      element.addEventListener('click', () => {
        drawerElement.placement = placement
        for (const [index, button] of buttons.entries()) {
          button.type = placements[index] === placement ? 'primary' : 'default'
        }
        onSelect?.(placement)
      })
    }))
  }
  drawerElement.placement = initial
  return create('antdwc-flex', (element) => {
    element.gap = 'small'
    element.wrap = true
    element.append(...buttons)
  })
}

export function demoShell(...children: Array<Node | string>): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'middle'
    element.align = 'flex-start'
    element.append(...children)
  })
}

export function extraActions(onClose: () => void): HTMLElement {
  return slot(
    'extra',
    create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.append(
        actionButton('Cancel', onClose),
        actionButton('OK', onClose, 'primary'),
      )
    }),
  )
}
