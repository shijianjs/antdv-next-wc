import Table from 'antdv-next/dist/table/index';
import {beforeAll, describe, expect, it} from 'vitest';
import {nextTick} from 'vue';

import {AntdwcTable} from '../src/elements/table';
import {shadowOf} from './helpers';

beforeAll(async () => {
  await import('../src/elements/table');
});

describe('antdwc-table', () => {
  it('renders rows from columns and dataSource properties', async () => {
    const host = document.createElement('antdwc-table') as any;
    host.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name'},
      {title: 'Age', dataIndex: 'age', key: 'age'},
    ];
    host.dataSource = [
      {key: '1', name: 'John Brown', age: 32},
      {key: '2', name: 'Jim Green', age: 42},
    ];
    document.body.append(host);
    await nextTick();

    const root = shadowOf(host);
    expect(root.querySelectorAll('.ant-table-thead th')).toHaveLength(2);
    expect(root.querySelectorAll('.ant-table-tbody .ant-table-row')).toHaveLength(2);
  });

  it('keeps scrollX / scrollY as element properties instead of the native scroll member', async () => {
    const host = document.createElement('antdwc-table') as any;
    host.scrollX = 600;
    host.scrollY = 200;
    document.body.append(host);
    await nextTick();

    expect(host.scrollX).toBe(600);
    expect(host.scrollY).toBe(200);
    expect(typeof host.scrollTo).toBe('function');
  });

  it('exposes the column sentinels used by row selection and expansion', () => {
    expect(AntdwcTable.EXPAND_COLUMN).toBe(Table.EXPAND_COLUMN);
    expect(AntdwcTable.SELECTION_COLUMN).toBe(Table.SELECTION_COLUMN);
    expect(AntdwcTable.SELECTION_ALL).toBe(Table.SELECTION_ALL);
    expect(AntdwcTable.SELECTION_INVERT).toBe(Table.SELECTION_INVERT);
    expect(AntdwcTable.SELECTION_NONE).toBe(Table.SELECTION_NONE);
  });
});
