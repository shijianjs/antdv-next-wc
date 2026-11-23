import {beforeAll, describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import {shadowOf} from './helpers';

beforeAll(async () => {
  await import('../src/elements/button');
});

describe('antdwc-button', () => {
  it('renders an antd button inside the shadow root', async () => {
    const host = document.createElement('antdwc-button');
    host.setAttribute('type', 'primary');
    host.textContent = 'Click me';
    document.body.append(host);
    await nextTick();

    const root = shadowOf(host);
    const button = root.querySelector('button');
    expect(button).not.toBeNull();
    expect(button!.className).toContain('ant-btn');
    expect(button!.className).toContain('ant-btn-primary');
    expect(host.shadowRoot).not.toBeNull();
  });

  it('declares runtime props as element properties and reflects primitives', async () => {
    const host = document.createElement('antdwc-button') as any;
    document.body.append(host);
    await nextTick();

    host.type = 'primary';
    await nextTick();
    expect(host.getAttribute('type')).toBe('primary');
    expect(shadowOf(host).querySelector('button')!.className).toContain('ant-btn-primary');

    host.danger = true;
    await nextTick();
    expect(host.hasAttribute('danger')).toBe(true);
    expect(shadowOf(host).querySelector('button')!.className).toContain('ant-btn-dangerous');
  });

  it('exposes a native slot outlet only for slots with light-DOM content', async () => {
    const host = document.createElement('antdwc-button');
    const icon = document.createElement('span');
    icon.slot = 'icon';
    icon.textContent = '★';
    host.append(icon, 'Save');
    document.body.append(host);
    await nextTick();

    const root = shadowOf(host);
    expect(root.querySelector('.ant-btn-icon')).not.toBeNull();
    expect(root.querySelector('slot[name="icon"]')).not.toBeNull();
    // Light-DOM content stays on the host; the slot projects it into the shadow root.
    expect(host.querySelector('span[slot="icon"]')).not.toBeNull();
    expect(host.textContent).toContain('Save');
  });

  it('forwards antd emits as prefixed CustomEvents with detail', async () => {
    const host = document.createElement('antdwc-button');
    host.textContent = 'Go';
    document.body.append(host);
    await nextTick();

    const seen: CustomEvent[] = [];
    host.addEventListener('antdwc-click', event => seen.push(event as CustomEvent));

    shadowOf(host).querySelector('button')!.dispatchEvent(new MouseEvent('click', {bubbles: true}));

    expect(seen).toHaveLength(1);
    expect(seen[0]!.detail).toBeInstanceOf(MouseEvent);
  });
});
