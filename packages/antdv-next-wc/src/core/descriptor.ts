import type {CSSProperties} from 'vue';

/**
 * Reads props from a light-DOM descriptor element.
 *
 * Custom elements expose declared props as JS properties, while a plain
 * element only carries attributes. Both are accepted so a container can model
 * either `antdwc-*` descriptors or ordinary markup without copying nodes.
 */
export function readDescriptorProp(element: Element, name: string): unknown {
  const property = (element as unknown as Record<string, unknown>)[name];
  if (property !== undefined) return property;
  const attribute = element.getAttribute(name);
  if (attribute === null) return undefined;
  if (attribute === '') return true;
  if (attribute === 'false') return false;
  if (attribute === 'true') return true;
  return attribute;
}

/** Pick only the descriptor props a container actually forwards. */
export function readDescriptorProps(
  element: Element,
  names: readonly string[],
): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  for (const name of names) {
    const value = readDescriptorProp(element, name);
    if (value !== undefined) props[name] = value;
  }
  return props;
}

/** A descriptor's own class/style stay on the generated component root. */
export function readDescriptorAppearance(element: Element): Record<string, unknown> {
  const appearance: Record<string, unknown> = {};
  const className = element.getAttribute('class');
  if (className) appearance.class = className;
  const style = cssStyleToObject(element);
  if (style) appearance.style = style;
  return appearance;
}

/** Semantic `styles.root` is a wrapper convention, not an upstream prop. */
export function readRootStyle(element: Element, prop = 'styles'): CSSProperties | undefined {
  const styles = (element as unknown as Record<string, unknown>)[prop] as
    | {root?: CSSProperties}
    | undefined;
  return styles?.root;
}

export function mergeRootStyle(
  element: Element,
  stylesProp = 'styles',
): CSSProperties | undefined {
  const style = cssStyleToObject(element);
  const root = readRootStyle(element, stylesProp);
  if (!style && !root) return undefined;
  return {...style, ...root};
}

/** Direct children that are not assigned to a named slot. */
export function bodyNodes(element: Element): Node[] {
  return Array.from(element.childNodes).filter(
    node => !(node.nodeType === Node.ELEMENT_NODE && (node as Element).hasAttribute('slot')),
  );
}

/** Direct children assigned to one named slot. */
export function namedSlotNodes(element: Element, name: string): Node[] {
  return Array.from(element.childNodes).filter(
    node =>
      node.nodeType === Node.ELEMENT_NODE &&
      (node as Element).getAttribute('slot') === name,
  );
}

/** A descriptor nested under a container is structural, not presentational. */
export function isDescriptor(node: Node, names: readonly string[]): node is Element {
  return node.nodeType === Node.ELEMENT_NODE
    && names.includes((node as Element).tagName.toLowerCase());
}

function cssStyleToObject(element: Element): CSSProperties | undefined {
  const style = (element as HTMLElement).style;
  if (!style || style.length === 0) return undefined;
  const out: Record<string, string> = {};
  for (const name of Array.from(style)) {
    out[name] = style.getPropertyValue(name);
  }
  return out as CSSProperties;
}
