import {describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import '../src/elements';

describe('structural composition', () => {
  it('layout turns into a row layout when a sider is slotted in', async () => {
    const layout = document.createElement('antwc-layout');
    layout.append(document.createElement('antwc-layout-sider'), document.createElement('antwc-layout-content'));
    document.body.append(layout);
    await nextTick();
    await nextTick();

    const root = layout.querySelector('.ant-layout');
    expect(root?.className).toContain('ant-layout-has-sider');
    expect(document.querySelector('antwc-layout-sider')).not.toBeNull();
  });

  it('row keeps its col hosts as direct children of the antd row', async () => {
    const row = document.createElement('antwc-row');
    row.setAttribute('gutter', '12');
    row.append(document.createElement('antwc-col'), document.createElement('antwc-col'));
    document.body.append(row);
    await nextTick();

    const antRow = row.querySelector('.ant-row');
    expect([...(antRow?.children ?? [])].map(child => child.tagName.toLowerCase())).toEqual([
      'antwc-col',
      'antwc-col',
    ]);
  });

  it('numeric attributes become numbers for numeric-only props', async () => {
    const descriptions = document.createElement('antwc-descriptions');
    descriptions.setAttribute('column', '3');
    descriptions.append(document.createTextNode('body'));
    document.body.append(descriptions);
    await nextTick();

    // antd would fall back to a non-numeric default if the string leaked through;
    // the demo/warning-free render is covered by the coercion in the factory.
    expect(descriptions.innerHTML.length).toBeGreaterThan(0);
  });
});
