import {h, type VNodeChild} from 'vue';

function elementToVNode(element: Element): VNodeChild {
  const props: Record<string, unknown> = {};
  for (const attribute of Array.from(element.attributes)) {
    if (attribute.name === 'class') {
      props.class = attribute.value;
    } else if (attribute.name === 'style') {
      props.style = attribute.value;
    } else {
      props[attribute.name] = attribute.value;
    }
  }
  const children = Array.from(element.childNodes).map(nodeToVNode);
  return h(element.tagName.toLowerCase(), props, children.length ? children : undefined);
}

function nodeToVNode(node: Node): VNodeChild {
  if (node.nodeType === 3) return node.textContent ?? '';
  if (node.nodeType === 11) {
    return Array.from(node.childNodes).map(nodeToVNode) as VNodeChild;
  }
  if (node.nodeType !== 1) return null;
  return elementToVNode(node as Element);
}

/**
 * Calendar's render props are typed as VueNode. A Web Components caller builds
 * cells with `document.createElement`, so adapt a DOM result into a VNode;
 * VNodes and primitives pass through unchanged.
 */
export function domToVNode(value: unknown): VNodeChild {
  if (typeof Node !== 'undefined' && value instanceof Node) return nodeToVNode(value);
  if (Array.isArray(value)) return value.map(domToVNode) as VNodeChild;
  return value as VNodeChild;
}
