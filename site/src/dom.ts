export type DomProps = Record<string, unknown>;

/**
 * Build a DOM node with typed tag inference. Primitive values become
 * attributes so a node works before it is connected; objects go through
 * properties because custom-element array props cannot be serialized.
 */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props?: DomProps,
  ...children: Array<Node | string | null | undefined>
): HTMLElementTagNameMap[K];
export function el(
  tag: string,
  props?: DomProps,
  ...children: Array<Node | string | null | undefined>
): HTMLElement;
export function el(
  tag: string,
  props: DomProps = {},
  ...children: Array<Node | string | null | undefined>
): HTMLElement {
  const node = document.createElement(tag);
  applyProps(node, props);
  appendChildren(node, children);
  return node;
}

/** Append only real nodes; null/undefined slots stay optional at call sites. */
export function appendChildren(
  node: HTMLElement,
  children: Array<Node | string | null | undefined>,
): void {
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.append(child instanceof Node ? child : document.createTextNode(child));
  }
}

/** Named slot content is a light-DOM child carrying the `slot` attribute. */
export function slot(name: string, ...children: Array<Node | string>): HTMLElement {
  return el('span', {slot: name}, ...children);
}

/** A text-only node keeps upstream copy out of HTML-string parsing. */
export function text(value: string): Text {
  return document.createTextNode(value);
}

function applyProps(node: HTMLElement, props: DomProps): void {
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null) continue;
    if (key === 'class') node.className = String(value);
    else if (typeof value === 'string' || typeof value === 'number') node.setAttribute(attributeName(key), String(value));
    else if (typeof value === 'boolean') {
      if (value) node.setAttribute(attributeName(key), '');
      else node.removeAttribute(attributeName(key));
    } else (node as unknown as Record<string, unknown>)[key] = value;
  }
}

/** Vue camelizes attribute names, so camelCase props are written as kebab. */
function attributeName(key: string): string {
  return key.replace(/([A-Z])/g, '-$1').toLowerCase();
}
