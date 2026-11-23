import {describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import {antdwcElements} from '../src/elements';
import {shadowOf} from './helpers';

const tags = Object.keys(antdwcElements);

/** Components whose default state renders nothing; they need a prop first. */
const allowedEmpty = new Set<string>(['antdwc-skeleton']);

describe('element smoke test', () => {
  it.each(tags)('%s upgrades and renders', async (tag) => {
    const host = document.createElement(tag);
    // BorderBeam inserts its layer into a real child element, so a bare text node is invalid.
    if (tag === 'antdwc-border-beam') host.innerHTML = '<div>x</div>';
    else host.textContent = tag === 'antdwc-menu' ? '' : 'x';
    document.body.append(host);
    await nextTick();
    await nextTick();

    expect(document.body.contains(host)).toBe(true);
    expect(host.shadowRoot).not.toBeNull();
    if (!allowedEmpty.has(tag)) {
      expect(shadowOf(host).innerHTML.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('portal components', () => {
  it.each([
    ['antdwc-modal', '.ant-modal'],
    ['antdwc-drawer', '.ant-drawer'],
  ])('%s portals its dialog into the shadow popup container', async (tag, selector) => {
    const el = document.createElement(tag) as any;
    el.open = true;
    el.textContent = 'body';
    document.body.append(el);
    await nextTick();
    await nextTick();
    await nextTick();

    const popup = shadowOf(el).querySelector('div[data-antdwc-popup]');
    expect(popup?.querySelector(selector)).not.toBeNull();
  });
  it('table reads columns and dataSource from properties', async () => {
    const table = document.createElement('antdwc-table') as any;
    table.pagination = false;
    table.columns = [
      {title: 'Name', dataIndex: 'name'},
      {title: 'Role', dataIndex: 'role'},
    ];
    table.dataSource = [
      {key: '1', name: 'Ada', role: 'Engineer'},
      {key: '2', name: 'Lin', role: 'Designer'},
    ];
    document.body.append(table);
    await nextTick();
    await nextTick();

    expect(shadowOf(table).querySelectorAll('.ant-table-row')).toHaveLength(2);
    expect(shadowOf(table).querySelectorAll('.ant-table-thead th')).toHaveLength(2);
  });
  it('tree renders treeData and expands all nodes', async () => {
    const tree = document.createElement('antdwc-tree') as any;
    tree.treeData = [
      {title: 'Parent', key: 'p', children: [{title: 'Child', key: 'c'}]},
    ];
    tree.defaultExpandAll = true;
    document.body.append(tree);
    await nextTick();
    await nextTick();

    expect(shadowOf(tree).querySelectorAll('.ant-tree-treenode').length).toBeGreaterThanOrEqual(2);
    expect(shadowOf(tree).querySelectorAll('.ant-tree-switcher_open').length).toBeGreaterThan(0);
  });
});

describe('property-driven composition', () => {
  it('select takes options from a property', async () => {
    const el = document.createElement('antdwc-select') as any;
    el.options = [
      {value: 'a', label: 'Alpha'},
      {value: 'b', label: 'Beta'},
    ];
    el.value = 'a';
    document.body.append(el);
    await nextTick();

    expect(shadowOf(el).querySelector('.ant-select-content')?.textContent).toBe('Alpha');
  });

  it('tabs / steps / menu / collapse / descriptions render from items', async () => {
    const tabs = document.createElement('antdwc-tabs') as any;
    tabs.items = [
      {key: '1', label: 'One', children: 'first'},
      {key: '2', label: 'Two', children: 'second'},
    ];
    const steps = document.createElement('antdwc-steps') as any;
    steps.items = [{title: 'A'}, {title: 'B'}, {title: 'C'}];
    const menu = document.createElement('antdwc-menu') as any;
    menu.items = [{key: 'a', label: 'Item A'}, {key: 'b', label: 'Item B'}];
    const collapse = document.createElement('antdwc-collapse') as any;
    collapse.items = [
      {key: '1', label: 'Panel 1', children: 'body'},
      {key: '2', label: 'Panel 2', children: 'body'},
    ];
    const descriptions = document.createElement('antdwc-descriptions') as any;
    descriptions.items = [
      {key: '1', label: 'L1', children: 'C1'},
      {key: '2', label: 'L2', children: 'C2'},
    ];
    document.body.append(tabs, steps, menu, collapse, descriptions);
    await nextTick();
    await nextTick();

    expect(shadowOf(tabs).querySelectorAll('.ant-tabs-tab')).toHaveLength(2);
    expect(shadowOf(steps).querySelectorAll('.ant-steps-item')).toHaveLength(3);
    expect(shadowOf(menu).querySelectorAll('.ant-menu-item')).toHaveLength(2);
    expect(shadowOf(collapse).querySelectorAll('.ant-collapse-item')).toHaveLength(2);
    expect(shadowOf(descriptions).querySelectorAll('.ant-descriptions-item')).toHaveLength(2);
  });
});
