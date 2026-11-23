import {create} from '../../dom'

export function rowOf(...cells: HTMLElement[]): HTMLElement {
  const element = create('antdwc-row')
  element.gutter = 16
  element.append(...cells)
  return element
}

export function cell(span: number, ...children: HTMLElement[]): HTMLElement {
  const element = create('antdwc-col')
  element.span = span
  element.append(...children)
  return element
}

/** Code-string twin of rowOf/cell: these must be repeated inside `code`. */
export const rowCode = `const row = (...cells) => {
  const element = create('antdwc-row')
  element.gutter = 16
  element.append(...cells)
  return element
}

const cell = (span, ...children) => {
  const element = create('antdwc-col')
  element.span = span
  element.append(...children)
  return element
}
`
