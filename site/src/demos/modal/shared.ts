import {create, slot} from '../../dom'

export type ModalElement = HTMLElementTagNameMap['antdwc-modal']

export const contents = ['Some contents...', 'Some contents...', 'Some contents...']

export function paragraphs(lines = contents): HTMLParagraphElement[] {
  return lines.map(text => create('p', (element) => {
    element.textContent = text
  }))
}

export function stateLine(text = 'open=false'): HTMLElement {
  return create('div', (element) => {
    element.className = 'modal-demo-state'
    element.textContent = text
  })
}

export function actionButton(
  label: string,
  onClick: () => void,
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    if (type) element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

/**
 * Modal is controlled: `open` only changes when the demo writes it back.
 * Cancel arrives separately from `update:open`, so both are mirrored here.
 */
export function bindModal(modal: ModalElement, onChange?: (open: boolean) => void): ModalElement {
  const apply = (open: boolean) => {
    modal.open = open
    onChange?.(open)
  }
  modal.addEventListener('antdwc-update-open', (event) => {
    apply(Boolean((event as CustomEvent).detail))
  })
  modal.addEventListener('antdwc-cancel', () => apply(false))
  modal.addEventListener('antdwc-close', () => apply(false))
  return modal
}

export function modal(title: string, configure?: (element: ModalElement) => void): ModalElement {
  const element = create('antdwc-modal', (node) => {
    node.open = false
    node.append(slot('title', title))
    configure?.(node)
  })
  return bindModal(element)
}

export function demoShell(...children: Array<Node | string>): HTMLElement {
  return create('div', (element) => {
    element.className = 'modal-demo-shell'
    element.append(...children)
  })
}
