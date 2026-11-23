/** The only DOM constructor: tag is a literal key, callback owns the instance. */
export function create<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  configure?: (element: HTMLElementTagNameMap[K]) => void,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tagName)
  configure?.(element)
  return element
}

/** Named slot content stays a light-DOM child carrying the `slot` attribute. */
export function slot(name: string, ...children: Array<Node | string>): HTMLElement {
  return create('span', (element) => {
    element.slot = name
    element.append(...children)
  })
}
