import {describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import '../src/elements/button';
import '../src/elements/flex';
import {shadowOf} from './helpers';

describe('antdwc-flex composition', () => {
  it('keeps light-DOM children as slotted flex content', async () => {
    const flex = document.createElement('antdwc-flex') as any;
    flex.gap = 8;
    const a = document.createElement('antdwc-button');
    a.textContent = 'A';
    const b = document.createElement('antdwc-button');
    b.textContent = 'B';
    flex.append(a, b);
    document.body.append(flex);
    await nextTick();

    const root = shadowOf(flex).querySelector('.ant-flex');
    expect(root).not.toBeNull();
    expect(root!.querySelector('slot')).not.toBeNull();
    // The children are projected through the slot, not cloned into the shadow.
    expect(flex.querySelectorAll('antdwc-button')).toHaveLength(2);
    expect(a.textContent).toBe('A');
    expect(b.textContent).toBe('B');
    expect((root as HTMLElement).style.gap).toBe('8px');
  });

  it('forwards host class/style to the inner root', () => {
    const flex = document.createElement('antdwc-flex');
    flex.className = 'demo-row';
    flex.setAttribute('style', 'padding: 4px');
    flex.textContent = 'x';
    document.body.append(flex);

    const root = shadowOf(flex).querySelector('.ant-flex')!;
    expect(root.classList.contains('demo-row')).toBe(true);
    expect((root as HTMLElement).style.padding).toBe('4px');
  });
});
