import {describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import '../src/elements/button';
import '../src/elements/flex';

describe('antwc-flex composition', () => {
  it('keeps light-DOM children as direct flex children after slot adoption', async () => {
    const flex = document.createElement('antwc-flex') as any;
    flex.gap = 8;
    const a = document.createElement('antwc-button');
    a.textContent = 'A';
    const b = document.createElement('antwc-button');
    b.textContent = 'B';
    flex.append(a, b);
    document.body.append(flex);
    // Nested custom elements mount inside the outer element's post-flush
    // callback, so their own slot adoption lands one tick later.
    await nextTick();

    const root = flex.querySelector('.ant-flex');
    expect(root).not.toBeNull();
    expect(root!.children).toHaveLength(2);
    expect(flex.querySelectorAll('antwc-button')).toHaveLength(2);
    // Each button keeps its own content, no cross-element slot stealing.
    expect(a.textContent).toBe('A');
    expect(b.textContent).toBe('B');
    expect(root!.style.gap).toBe('8px');
  });

  it('forwards host class/style to the inner root', () => {
    const flex = document.createElement('antwc-flex');
    flex.className = 'demo-row';
    flex.setAttribute('style', 'padding: 4px');
    flex.textContent = 'x';
    document.body.append(flex);

    const root = flex.querySelector('.ant-flex')!;
    expect(root.classList.contains('demo-row')).toBe(true);
    expect((root as HTMLElement).style.padding).toBe('4px');
  });
});
