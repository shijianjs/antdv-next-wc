import {beforeAll, describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

beforeAll(async () => {
  await import('../src/elements/button');
});

describe('antwc-button', () => {
  it('renders an antd button inside the host element', async () => {
    const host = document.createElement('antwc-button');
    host.setAttribute('type', 'primary');
    host.textContent = 'Click me';
    document.body.append(host);
    await nextTick();

    const button = host.querySelector('button');
    expect(button).not.toBeNull();
    expect(button!.className).toContain('ant-btn');
    expect(button!.className).toContain('ant-btn-primary');
    expect(host.textContent).toContain('Click me');
  });

  it('declares runtime props as element properties and reflects primitives', async () => {
    const host = document.createElement('antwc-button') as any;
    document.body.append(host);
    await nextTick();

    host.type = 'primary';
    await nextTick();
    expect(host.getAttribute('type')).toBe('primary');
    expect(host.querySelector('button')!.className).toContain('ant-btn-primary');

    host.danger = true;
    await nextTick();
    expect(host.hasAttribute('danger')).toBe(true);
    expect(host.querySelector('button')!.className).toContain('ant-btn-dangerous');
  });

  it('bridges declared slots as light-DOM slot outlets', async () => {
    const host = document.createElement('antwc-button');
    const icon = document.createElement('span');
    icon.slot = 'icon';
    icon.textContent = '★';
    host.append(icon, 'Save');
    document.body.append(host);
    await nextTick();

    expect(host.querySelector('.ant-btn-icon')).not.toBeNull();
    expect(host.textContent).toContain('★');
    expect(host.textContent).toContain('Save');
  });

  it('forwards antd emits as prefixed CustomEvents with detail', async () => {
    const host = document.createElement('antwc-button');
    host.textContent = 'Go';
    document.body.append(host);
    await nextTick();

    const seen: CustomEvent[] = [];
    host.addEventListener('antwc-click', event => seen.push(event as CustomEvent));

    host.querySelector('button')!.dispatchEvent(new MouseEvent('click', {bubbles: true}));

    expect(seen).toHaveLength(1);
    expect(seen[0]!.detail).toBeInstanceOf(MouseEvent);
  });
});
