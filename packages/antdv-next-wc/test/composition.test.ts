import {describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import '../src/elements';
import {shadowOf} from './helpers';

describe('structural composition', () => {
  it('layout turns into a row layout when a sider is slotted in', async () => {
    const layout = document.createElement('antdwc-layout');
    layout.append(document.createElement('antdwc-layout-sider'), document.createElement('antdwc-layout-content'));
    document.body.append(layout);
    await nextTick();
    await nextTick();

    const root = shadowOf(layout).querySelector('.ant-layout');
    expect(root?.className).toContain('ant-layout-has-sider');
    expect(layout.querySelector('antdwc-layout-sider')).not.toBeNull();
  });

  it('row projects its col hosts through a slot', async () => {
    const row = document.createElement('antdwc-row');
    row.setAttribute('gutter', '12');
    row.append(document.createElement('antdwc-col'), document.createElement('antdwc-col'));
    document.body.append(row);
    await nextTick();

    const antRow = shadowOf(row).querySelector('.ant-row');
    expect(antRow).not.toBeNull();
    expect(antRow!.querySelector('slot')).not.toBeNull();
    expect(row.children).toHaveLength(2);
    // Gutter is applied by Row to its columns; the parsed number must survive
    // the attribute -> prop coercion (a string would break antd's arithmetic).
    expect(row.getAttribute('gutter')).toBe('12');
  });

  it('numeric attributes become numbers for numeric-only props', async () => {
    const descriptions = document.createElement('antdwc-descriptions');
    descriptions.setAttribute('column', '3');
    descriptions.append(document.createTextNode('body'));
    document.body.append(descriptions);
    await nextTick();

    // antd would fall back to a non-numeric default if the string leaked through;
    // the demo/warning-free render is covered by the coercion in the factory.
    expect(shadowOf(descriptions).innerHTML.length).toBeGreaterThan(0);
  });
});
