import {create} from '../../dom'

export function triggerButton(text: string, danger = false): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    if (danger) element.danger = true
    element.append(text)
  })
}

export function statusLine(text = 'Ready'): HTMLDivElement {
  return create('div', (element) => {
    element.className = 'popconfirm-status'
    element.append(text)
  })
}

export function setStatus(line: HTMLElement, text: string): void {
  line.textContent = text
}
