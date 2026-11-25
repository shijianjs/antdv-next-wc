import type {TableProps} from 'antdv-next';
import {h, type VNodeChild} from 'vue';
import {AntdwcTable} from 'antdv-next-wc';
import {create} from '../../dom';

export type TableRecord = Record<string, any>;
export type TableColumn = NonNullable<TableProps<TableRecord>['columns']>[number];
export type TableChange = [any, Record<string, unknown>, any, any];

export type TableHost = Omit<HTMLElement, 'scroll' | 'scrollTo'> & {
  columns?: TableColumn[];
  dataSource?: TableRecord[];
  pagination?: false | Record<string, unknown>;
  loading?: boolean | Record<string, unknown>;
  bordered?: boolean;
  size?: 'large' | 'medium' | 'small';
  scrollX?: string | number;
  scrollY?: string | number;
  sticky?: boolean | Record<string, unknown>;
  rowSelection?: Record<string, unknown>;
  expandable?: Record<string, unknown>;
  rowKey?: string | ((record: TableRecord, index?: number) => string | number);
  onRow?: (record: TableRecord, index?: number) => Record<string, unknown>;
  tableLayout?: 'auto' | 'fixed';
  showHeader?: boolean;
  showSorterTooltip?: Record<string, unknown>;
  virtual?: boolean;
  summary?: (data: readonly TableRecord[]) => VNodeChild;
  styles?: Record<string, unknown>;
  classes?: Record<string, unknown>;
  scrollTo?: (config: Record<string, unknown>) => void;
};

export const EXPAND_COLUMN = AntdwcTable.EXPAND_COLUMN;
export const SELECTION_COLUMN = AntdwcTable.SELECTION_COLUMN;
export const SELECTION_ALL = AntdwcTable.SELECTION_ALL;
export const SELECTION_INVERT = AntdwcTable.SELECTION_INVERT;
export const SELECTION_NONE = AntdwcTable.SELECTION_NONE;

export function table(configure?: (element: TableHost) => void): TableHost {
  const element = create('antdwc-table') as unknown as TableHost;
  configure?.(element);
  return element;
}

export function stack(className = ''): HTMLDivElement {
  return create('div', (element) => {
    element.className = `table-demo-stack ${className}`.trim();
  });
}

export function row(className = ''): HTMLDivElement {
  return create('div', (element) => {
    element.className = `table-demo-row ${className}`.trim();
  });
}

export function toolbar(...children: Array<Node | string>): HTMLDivElement {
  const bar = row('table-demo-toolbar');
  bar.append(...children);
  return bar;
}

export function output(initial = 'ready'): HTMLPreElement {
  return create('pre', (element) => {
    element.className = 'table-demo-output';
    element.textContent = initial;
  });
}

export function note(text: string): HTMLParagraphElement {
  return create('p', (element) => {
    element.className = 'table-demo-note';
    element.textContent = text;
  });
}

export function tableSlot(name: string, text: string): HTMLSpanElement {
  return create('span', (element) => {
    element.slot = name;
    element.textContent = text;
  });
}

export function changeHandler(handler: (...args: TableChange) => void) {
  return (event: Event) => {
    const detail = (event as CustomEvent<TableChange>).detail;
    handler(...detail);
  };
}

export function tagsCell(tags: string[]): VNodeChild {
  return h(
    'span',
    {class: 'table-demo-tags'},
    tags.map(tag =>
      h('antdwc-tag', {color: tag === 'loser' ? 'volcano' : tag.length > 5 ? 'geekblue' : 'green'}, tag.toUpperCase()),
    ),
  );
}

export function linkCell(text: string, onClick?: () => void): VNodeChild {
  return h('a', {href: 'javascript:void(0)', onClick}, text);
}

export function actionCell(name: string): VNodeChild {
  return h('span', {class: 'table-demo-actions'}, [
    h('a', {href: 'javascript:void(0)'}, `Invite ${name}`),
    h('span', {class: 'table-demo-action-separator'}, '|'),
    h('a', {href: 'javascript:void(0)'}, 'Delete'),
  ]);
}

export function textCell(text: unknown): VNodeChild {
  return String(text ?? '');
}

export function pCell(text: string): VNodeChild {
  return h('p', {class: 'table-demo-expanded'}, text);
}

export function summaryFooter(
  rows: Array<{cells: Array<{text: string; colSpan?: number; className?: string}>}>,
  sticky = false,
): VNodeChild {
  return rows.map(row =>
    h(
      'tr',
      {class: `ant-table-summary-row${sticky ? ' ant-table-summary-sticky' : ''}`},
      row.cells.map(cell =>
        h('td', {class: `ant-table-cell ${cell.className ?? ''}`.trim(), colSpan: cell.colSpan}, cell.text),
      ),
    ),
  );
}

export interface Person {
  key: string;
  name: string;
  age: number;
  address: string;
}

export const people: Person[] = [
  {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park'},
  {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park'},
  {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
];

export const personColumns: TableColumn[] = [
  {title: 'Name', dataIndex: 'name', key: 'name'},
  {title: 'Age', dataIndex: 'age', key: 'age'},
  {title: 'Address', dataIndex: 'address', key: 'address'},
];

export function manyPeople(count: number, prefix = 'Edward King'): Person[] {
  return Array.from({length: count}, (_, index) => ({
    key: String(index),
    name: `${prefix} ${index}`,
    age: 32,
    address: `London, Park Lane no. ${index}`,
  }));
}

export function cloneColumns(columns: TableColumn[]): TableColumn[] {
  return columns.map(column => ({...column}));
}
