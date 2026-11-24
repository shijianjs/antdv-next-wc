import {create} from '../../dom';

export function space(
  configure?: (element: HTMLElementTagNameMap['antdwc-space']) => void,
): HTMLElementTagNameMap['antdwc-space'] {
  return create('antdwc-space', (host) => {
    configure?.(host);
  });
}

export function compact(
  configure?: (element: HTMLElementTagNameMap['antdwc-space-compact']) => void,
): HTMLElementTagNameMap['antdwc-space-compact'] {
  return create('antdwc-space-compact', (host) => {
    configure?.(host);
  });
}

export function button(
  label: string,
  type: 'default' | 'primary' | 'dashed' | 'link' = 'default',
): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (host) => {
    host.type = type;
    host.textContent = label;
  });
}

export function text(value: string): HTMLSpanElement {
  return create('span', (host) => {
    host.textContent = value;
  });
}

export function block(value: string): HTMLSpanElement {
  return create('span', (host) => {
    host.className = 'space-demo-block';
    host.textContent = value;
  });
}

export function input(
  value: string,
  width?: string,
): HTMLElementTagNameMap['antdwc-input'] {
  return create('antdwc-input', (host) => {
    host.value = value;
    if (width) {
      host.style.display = 'block';
      host.style.width = width;
      host.styles = {root: {width: '100%'}};
    }
  });
}

export function card(title: string): HTMLElementTagNameMap['antdwc-card'] {
  return create('antdwc-card', (host) => {
    host.title = title;
    host.size = 'small';
    host.append(
      create('p', (node) => {
        node.textContent = 'Card content';
      }),
      create('p', (node) => {
        node.textContent = 'Card content';
      }),
    );
  });
}

export function frame(className = 'space-demo-frame'): HTMLDivElement {
  return create('div', (host) => {
    host.className = className;
  });
}
