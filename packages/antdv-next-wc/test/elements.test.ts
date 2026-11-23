import {describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import {antwcElements} from '../src/elements';

const tags = Object.keys(antwcElements);

/** Components whose default state renders nothing; they need a prop first. */
const allowedEmpty = new Set<string>(['antwc-skeleton']);

describe('element smoke test', () => {
  it.each(tags)('%s upgrades and renders', async (tag) => {
    const host = document.createElement(tag);
    host.textContent = tag === 'antwc-menu' ? '' : 'x';
    document.body.append(host);
    await nextTick();
    await nextTick();

    expect(document.body.contains(host)).toBe(true);
    if (!allowedEmpty.has(tag)) {
      expect(host.innerHTML.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('property-driven composition', () => {
  it('select takes options from a property', async () => {
    const el = document.createElement('antwc-select') as any;
    el.options = [
      {value: 'a', label: 'Alpha'},
      {value: 'b', label: 'Beta'},
    ];
    el.value = 'a';
    document.body.append(el);
    await nextTick();

    expect(el.querySelector('.ant-select-content')?.textContent).toBe('Alpha');
  });

  it('tabs / steps / menu / collapse / descriptions render from items', async () => {
    const tabs = document.createElement('antwc-tabs') as any;
    tabs.items = [
      {key: '1', label: 'One', children: 'first'},
      {key: '2', label: 'Two', children: 'second'},
    ];
    const steps = document.createElement('antwc-steps') as any;
    steps.items = [{title: 'A'}, {title: 'B'}, {title: 'C'}];
    const menu = document.createElement('antwc-menu') as any;
    menu.items = [{key: 'a', label: 'Item A'}, {key: 'b', label: 'Item B'}];
    const collapse = document.createElement('antwc-collapse') as any;
    collapse.items = [
      {key: '1', label: 'Panel 1', children: 'body'},
      {key: '2', label: 'Panel 2', children: 'body'},
    ];
    const descriptions = document.createElement('antwc-descriptions') as any;
    descriptions.items = [
      {key: '1', label: 'L1', children: 'C1'},
      {key: '2', label: 'L2', children: 'C2'},
    ];
    document.body.append(tabs, steps, menu, collapse, descriptions);
    await nextTick();
    await nextTick();

    expect(tabs.querySelectorAll('.ant-tabs-tab')).toHaveLength(2);
    expect(steps.querySelectorAll('.ant-steps-item')).toHaveLength(3);
    expect(menu.querySelectorAll('.ant-menu-item')).toHaveLength(2);
    expect(collapse.querySelectorAll('.ant-collapse-item')).toHaveLength(2);
    expect(descriptions.querySelectorAll('.ant-descriptions-item')).toHaveLength(2);
  });
});
