import {create} from '../../dom'

export function button(
  label: string,
  onClick: () => void,
  type: 'default' | 'primary' = 'default',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

export function row(...children: Array<Node | string>): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'middle'
    element.align = 'center'
    element.wrap = true
    element.append(...children)
  })
}

export function stack(...children: Array<Node | string>): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'middle'
    element.align = 'flex-start'
    element.append(...children)
  })
}

export function stateLine(text: string): HTMLElement {
  return create('div', (element) => {
    element.className = 'message-demo-state'
    element.textContent = text
  })
}

export function clearMessages(): void {
  window.antdwcMessage.destroy()
  window.antdwcMessage.config({stack: false})
}
