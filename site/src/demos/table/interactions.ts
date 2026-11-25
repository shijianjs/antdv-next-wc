import type {DemoDefinition} from '../../docs/demo/types';
import {h} from 'vue';
import {create} from '../../dom';
import {
  EXPAND_COLUMN,
  changeHandler,
  linkCell,
  output,
  pCell,
  personColumns,
  people,
  stack,
  table,
  textCell,
  type TableColumn,
} from './shared';

const hiddenCode = `const group = create('antdwc-checkbox-group', element => {
  element.options = columnOptions
  element.value = allColumnKeys
})
group.addEventListener('antdwc-change', event => {
  checked = event.detail
  table.columns = baseColumns.map(column => ({ ...column, hidden: !checked.includes(column.key) }))
})`;

function renderHidden(): HTMLElement {
  const baseColumns: TableColumn[] = Array.from({length: 8}, (_, index) => ({
    title: `Column ${index + 1}`,
    dataIndex: 'address',
    key: String(index + 1),
  }));
  const checked = baseColumns.map(column => String(column.key));
  const options = baseColumns.map(column => ({label: String(column.title), value: String(column.key)}));
  const group = create('antdwc-checkbox-group', (element) => {
    element.options = options;
    element.value = checked;
  });
  const divider = create('antdwc-divider', (element) => {
    element.textContent = 'Columns displayed';
  });
  const host = table((element) => {
    element.columns = baseColumns.map(column => ({...column, hidden: false}));
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York Park'},
      {key: '2', name: 'Jim Green', age: 40, address: 'London Park'},
    ];
    group.addEventListener('antdwc-change', (event) => {
      const list = (event as CustomEvent<string[]>).detail;
      group.value = list;
      element.columns = baseColumns.map(column => ({...column, hidden: !list.includes(String(column.key))}));
    });
  });
  const body = stack();
  body.append(divider, group, host);
  return body;
}

const dragCode = `let dragKey = null
function onRow(record) {
  return {
    draggable: true,
    onDragstart: () => { dragKey = record.key },
    onDragover: event => event.preventDefault(),
    onDrop: () => moveRow(dragKey, record.key),
  }
}
const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.onRow = onRow
})
function moveRow(fromKey, toKey) {
  const next = [...table.dataSource]
  const [moved] = next.splice(next.findIndex(row => row.key === fromKey), 1)
  next.splice(next.findIndex(row => row.key === toKey), 0, moved)
  table.dataSource = next
}`;

function renderDrag(): HTMLElement {
  const status = output('drag a row to reorder');
  let dragging: string | null = null;
  const host = table((element) => {
    let rows = [...people];
    const columns: TableColumn[] = [
      {title: 'Name', dataIndex: 'name', key: 'name'},
      {title: 'Age', dataIndex: 'age', key: 'age'},
      {title: 'Address', dataIndex: 'address', key: 'address'},
    ];
    const move = (toKey: string) => {
      if (!dragging || dragging === toKey) return;
      const next = [...rows];
      const fromIndex = next.findIndex(row => row.key === dragging);
      const toIndex = next.findIndex(row => row.key === toKey);
      if (fromIndex < 0 || toIndex < 0) return;
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved!);
      rows = next;
      element.dataSource = next;
      status.textContent = `order: ${next.map(row => row.name).join(' → ')}`;
      dragging = null;
    };
    element.columns = columns;
    element.dataSource = rows;
    element.onRow = (record: any) => ({
      draggable: true,
      onDragstart: () => {
        dragging = record.key;
        status.textContent = `dragging: ${record.name}`;
      },
      onDragover: (event: Event) => event.preventDefault(),
      onDrop: () => move(record.key),
    });
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const dragHandlerCode = `let dragKey = null
const columns = [
  { title: '', key: 'sort', width: 48, render: (_, record) =>
      h('span', {
        class: 'drag-handle', draggable: true,
        onDragstart: event => {
          dragKey = record.key
          event.dataTransfer?.setData('text/plain', record.key)
        },
      }, '::'),
  },
  ...personColumns,
]
table.onRow = record => ({ onDragover: e => e.preventDefault(), onDrop: () => moveRow(record.key) })`;

function renderDragHandler(): HTMLElement {
  const status = output('drag by the handle column');
  let dragging: string | null = null;
  const host = table((element) => {
    let rows = [...people];
    const columns: TableColumn[] = [
      {
        title: '',
        key: 'sort',
        width: 48,
        render: (_text, record) =>
          h(
            'span',
            {
              class: 'table-demo-drag-handle',
              draggable: true,
              onDragstart: (event: DragEvent) => {
                dragging = record.key;
                event.dataTransfer?.setData('text/plain', String(record.key));
              },
            },
            '::',
          ),
      },
      ...personColumns,
    ];
    const move = (toKey: string) => {
      if (!dragging || dragging === toKey) return;
      const next = [...rows];
      const fromIndex = next.findIndex(row => row.key === dragging);
      const toIndex = next.findIndex(row => row.key === toKey);
      if (fromIndex < 0 || toIndex < 0) return;
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved!);
      rows = next;
      element.dataSource = next;
      status.textContent = `order: ${next.map(row => row.name).join(' → ')}`;
      dragging = null;
    };
    element.columns = columns;
    element.dataSource = rows;
    element.onRow = (record: any) => ({
      onDragover: (event: Event) => event.preventDefault(),
      onDrop: () => move(record.key),
    });
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const resizeCode = `function defaultColumns() {
  return [
    { title: 'Date', dataIndex: 'date', width: 200, resizable: true },
    { title: 'Amount', dataIndex: 'amount', width: 120, resizable: true, minWidth: 80 },
    { title: 'Type', dataIndex: 'type', width: 120, resizable: true },
    { title: 'Note', dataIndex: 'note', width: 160, resizable: true },
    { title: 'Action', key: 'action' },
  ]
}
const table = create('antdwc-table')
table.columns = defaultColumns()
table.addEventListener('antdwc-resizeColumn', event => {
  const [width, , key] = event.detail
  table.columns = table.columns.map(column => column.key === key ? { ...column, width } : column)
})`;

function renderResize(): HTMLElement {
  const makeColumns = (): TableColumn[] => [
    {title: 'Date', dataIndex: 'date', key: 'date', width: 200, resizable: true},
    {title: 'Amount', dataIndex: 'amount', key: 'amount', width: 120, resizable: true, minWidth: 80, sorter: (a, b) => a.amount - b.amount},
    {title: 'Type', dataIndex: 'type', key: 'type', width: 120, resizable: true},
    {title: 'Note', dataIndex: 'note', key: 'note', width: 160, resizable: true},
    {title: 'Action', key: 'action', render: () => linkCell('Delete')},
  ];
  const reset = create('antdwc-button', (element) => {
    element.textContent = 'Reset widths';
  });
  const status = output('resizable columns · drag the header edge');
  const host = table((element) => {
    element.columns = makeColumns();
    element.dataSource = [
      {key: 0, date: '2018-02-11', amount: 120, type: 'income', note: 'transfer'},
      {key: 1, date: '2018-03-11', amount: 243, type: 'income', note: 'transfer'},
      {key: 2, date: '2018-04-11', amount: 98, type: 'income', note: 'transfer'},
    ];
    element.bordered = true;
    const resize = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      const [width, , key] = Array.isArray(detail) ? detail : [detail?.width, detail?.column, detail?.columnKey];
      element.columns = (element.columns ?? []).map(column => (column.key === key ? {...column, width} : column));
      status.textContent = `resized: ${String(key)} → ${String(width)}px`;
    };
    element.addEventListener('antdwc-resizeColumn', resize);
    element.addEventListener('antdwc-resize-column', resize);
    reset.addEventListener('click', () => {
      element.columns = makeColumns();
      status.textContent = 'resized: reset';
    });
  });
  const body = stack();
  body.append(reset, host, status);
  return body;
}

const editRowCode = `let editingKey = ''
let model = { name: '', age: 0, address: '' }
const columns = [
  { title: 'Name', dataIndex: 'name', render: (text, record) =>
      editingKey === record.key
        ? h('antdwc-input', { value: model.name, onAntdwcUpdateValue: event => model.name = event.detail })
        : text,
  },
  ...
  { title: 'Operation', render: (_, record) => editingKey === record.key
      ? h('span', [h('a', { onClick: () => save(record.key) }, 'Save'), h('a', { onClick: cancel }, 'Cancel')])
      : h('a', { disabled: editingKey !== '', onClick: () => edit(record) }, 'Edit'),
  },
]`;

function renderEditRow(): HTMLElement {
  const status = output('double-click Edit to start');
  const origin = Array.from({length: 100}, (_, index) => ({
    key: String(index),
    name: `Edward ${index}`,
    age: 32,
    address: `London Park no. ${index}`,
  }));
  let rows = [...origin];
  let editingKey = '';
  const model: Record<string, any> = {name: '', age: 0, address: ''};
  const host = table((element) => {
    let columns: TableColumn[] = [];
    const refresh = () => {
      element.columns = [...columns];
      element.dataSource = rows.map(row => ({...row}));
    };
    const cancel = () => {
      editingKey = '';
      status.textContent = 'edit cancelled';
      refresh();
    };
    const save = (key: string) => {
      if (!String(model.name).trim() || !String(model.address).trim() || Number(model.age) <= 0) {
        status.textContent = 'save rejected: name / age / address required';
        return;
      }
      rows = rows.map(row => (row.key === key ? {...row, ...model} : row));
      editingKey = '';
      status.textContent = 'saved row';
      refresh();
    };
    const edit = (record: any) => {
      model.name = record.name;
      model.age = record.age;
      model.address = record.address;
      editingKey = record.key;
      status.textContent = `editing ${record.name}`;
      refresh();
    };
    const cell = (title: string, dataIndex: string, renderInput?: (value: any) => any) =>
      ({title, dataIndex, key: dataIndex, render: (text: any, record: any) => {
        if (editingKey !== record.key) return text;
        return renderInput ? renderInput(model[dataIndex]) : h('antdwc-input', {
          value: String(model[dataIndex] ?? ''),
          onAntdwcUpdateValue: (event: CustomEvent) => {
            model[dataIndex] = event.detail;
          },
        });
      }});
    columns = [
      {...cell('Name', 'name') as TableColumn, width: '25%'},
      {...cell('Age', 'age', value => h('antdwc-input-number', {
        value,
        onAntdwcUpdateValue: (event: CustomEvent) => {
          model.age = Number(event.detail);
        },
      })) as TableColumn, width: '15%'},
      {...cell('Address', 'address') as TableColumn, width: '40%'},
      {
        title: 'Operation',
        key: 'operation',
        render: (_text, record) =>
          editingKey === record.key
            ? h('span', {class: 'table-demo-actions'}, [
                h('a', {href: 'javascript:void(0)', onClick: () => save(record.key)}, 'Save'),
                h('a', {href: 'javascript:void(0)', onClick: cancel}, 'Cancel'),
              ])
            : h('a', {
                href: 'javascript:void(0)',
                class: editingKey === '' ? '' : 'table-demo-disabled',
                onClick: () => {
                  if (editingKey === '') edit(record);
                },
              }, 'Edit'),
      },
    ];
    element.columns = columns;
    element.dataSource = rows;
    element.bordered = true;
    element.pagination = {onChange: cancel} as any;
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const editCellCode = `const columns = [
  { title: 'Name', dataIndex: 'name', onCell: record => ({ onClick: () => startEdit(record) }),
    render: (text, record) => editing?.key === record.key
      ? h('antdwc-input', { value: inputValue, onAntdwcUpdateValue: e => inputValue = e.detail })
      : text,
  },
  { title: 'Age', dataIndex: 'age' },
  { title: 'Address', dataIndex: 'address' },
  { title: 'Operation', render: (_, record) => h('a', { onClick: () => remove(record.key) }, 'Delete') },
]`;

function renderEditCell(): HTMLElement {
  const status = output('click a name cell to edit');
  let count = 2;
  let rows = [
    {key: '0', name: 'Edward King 0', age: '32', address: 'London, Park Lane no. 0'},
    {key: '1', name: 'Edward King 1', age: '32', address: 'London, Park Lane no. 1'},
  ];
  let editing: {key: string; dataIndex: string} | null = null;
  let inputValue = '';
  const add = create('antdwc-button', (element) => {
    element.type = 'primary';
    element.textContent = 'Add a row';
  });
  const host = table((element) => {
    let columns: TableColumn[] = [];
    const refresh = () => {
      element.columns = [...columns];
      element.dataSource = rows.map(row => ({...row}));
    };
    const save = (record: any) => {
      if (!editing) return;
      inputValue = String(inputValue);
      rows = rows.map(row => (row.key === record.key ? {...row, [editing!.dataIndex]: inputValue} : row));
      editing = null;
      status.textContent = 'cell saved';
      refresh();
    };
    const start = (record: any, dataIndex: string) => {
      editing = {key: record.key, dataIndex};
      inputValue = String(record[dataIndex]);
      status.textContent = `editing ${record.name} · ${dataIndex}`;
      refresh();
    };
    columns = [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        width: '30%',
        onCell: (record: any) => ({
          onClick: () => start(record, 'name'),
        }),
        render: (text: unknown, record: any) =>
          editing?.key === record.key && editing!.dataIndex === 'name'
            ? h('antdwc-input', {
                value: inputValue,
                onAntdwcUpdateValue: (event: CustomEvent) => {
                  inputValue = String(event.detail);
                },
                onKeydown: (event: KeyboardEvent) => {
                  if (event.key === 'Enter') save(record);
                },
                onFocusout: () => save(record),
              })
            : textCell(text),
      },
      {title: 'Age', dataIndex: 'age', key: 'age'},
      {title: 'Address', dataIndex: 'address', key: 'address'},
      {
        title: 'Operation',
        key: 'operation',
        render: (_text, record) =>
          h('a', {
            href: 'javascript:void(0)',
            onClick: () => {
              rows = rows.filter(row => row.key !== record.key);
              if (editing?.key === record.key) editing = null;
              status.textContent = `deleted ${record.key}`;
              refresh();
            },
          }, 'Delete'),
      },
    ];
    add.addEventListener('click', () => {
      const key = String(count);
      rows = [
        ...rows,
        {key, name: `Edward King ${key}`, age: '32', address: `London, Park Lane no. ${key}`},
      ];
      count += 1;
      status.textContent = `added row ${key}`;
      refresh();
    });
    refresh();
    element.bordered = true;
  });
  const body = stack();
  body.append(add, host, status);
  return body;
}

const ellipsisCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', dataIndex: 'name', width: 150, render: text => h('a', text) },
    { title: 'Age', dataIndex: 'age', width: 80 },
    { title: 'Address', dataIndex: 'address', ellipsis: true },
  ]
  element.dataSource = rows
})`;

function renderEllipsis(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name', width: 150, render: text => linkCell(String(text))},
      {title: 'Age', dataIndex: 'age', key: 'age', width: 80},
      {title: 'Address', dataIndex: 'address', key: 'address 1', ellipsis: true},
      {title: 'Long Column Long Column Long Column', dataIndex: 'address', key: 'address 2', ellipsis: true},
      {title: 'Long Column Long Column', dataIndex: 'address', key: 'address 3', ellipsis: true},
      {title: 'Long Column', dataIndex: 'address', key: 'address 4', ellipsis: true},
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park, New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, address: 'London No. 2 Lake Park, London No. 2 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park, Sydney No. 1 Lake Park'},
    ];
  });
  return stack().appendChild(host).parentElement!;
}

const tooltipEllipsisCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', dataIndex: 'name', render: text => h('a', text) },
    { title: 'Address', dataIndex: 'address', ellipsis: { showTitle: false },
      render: text => h('antdwc-tooltip', { title: text }, () => h('span', { class: 'ellipsis-text' }, text)),
    },
  ]
})`;

function renderTooltipEllipsis(): HTMLElement {
  const host = table((element) => {
    const addressColumn = (title: string, key: string): TableColumn => ({
      title,
      dataIndex: 'address',
      key,
      ellipsis: {showTitle: false},
      render: text =>
        h(
          'antdwc-tooltip',
          {title: String(text), placement: 'topLeft'},
          {default: () => h('span', {class: 'table-demo-ellipsis'}, String(text))},
        ),
    });
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name', width: 150, render: text => linkCell(String(text))},
      {title: 'Age', dataIndex: 'age', key: 'age', width: 80},
      addressColumn('Address', 'address 1'),
      addressColumn('Long Column Long Column Long Column', 'address 2'),
      addressColumn('Long Column Long Column', 'address 3'),
      addressColumn('Long Column', 'address 4'),
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park, New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, address: 'London No. 2 Lake Park, London No. 2 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park, Sydney No. 1 Lake Park'},
    ];
  });
  return stack().appendChild(host).parentElement!;
}

const expandCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age' },
    { title: 'Address', dataIndex: 'address' },
    { title: 'Action', key: 'x', render: () => h('a', 'Delete') },
  ]
  element.dataSource = rows
  element.expandable = {
    rowExpandable: record => record.name !== 'Not Expandable',
    expandedRowRender: record => h('p', { class: 'expanded' }, record.description),
  }
})`;

const expandRows = [
  {key: 1, name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park', description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.'},
  {key: 2, name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park', description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.'},
  {key: 3, name: 'Not Expandable', age: 29, address: 'Jiangsu No. 1 Lake Park', description: 'This not expandable'},
  {key: 4, name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park', description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.'},
];

function expandColumns(): TableColumn[] {
  return [
    {title: 'Name', dataIndex: 'name', key: 'name'},
    {title: 'Age', dataIndex: 'age', key: 'age'},
    {title: 'Address', dataIndex: 'address', key: 'address'},
    {title: 'Action', dataIndex: '', key: 'x', render: () => linkCell('Delete')},
  ];
}

function renderExpand(): HTMLElement {
  const host = table((element) => {
    element.columns = expandColumns();
    element.dataSource = expandRows;
    element.expandable = {
      rowExpandable: (record: any) => record.name !== 'Not Expandable',
      expandedRowRender: (record: any) => pCell(record.description),
    };
  });
  return stack().appendChild(host).parentElement!;
}

const expandAllCode = `element.expandable = {
  rowExpandable: record => record.name !== 'Not Expandable',
  showExpandAll: true,
  expandedRowRender: record => h('p', record.description),
}`;

function renderExpandAll(): HTMLElement {
  const host = table((element) => {
    element.columns = expandColumns().filter(column => column.key !== 'x');
    element.dataSource = expandRows;
    element.expandable = {
      rowExpandable: (record: any) => record.name !== 'Not Expandable',
      showExpandAll: true,
      expandedRowRender: (record: any) => pCell(record.description),
    };
  });
  return stack().appendChild(host).parentElement!;
}

const expandStickyCode = `const columns = [
  { title: 'Team', dataIndex: 'team', fixed: 'start',
    onCell: (_, index = 0) => index % 2 === 0 ? { rowSpan: 2 } : { rowSpan: 0 } },
  EXPAND_COLUMN,
  { title: 'Name', dataIndex: 'name' },
  { title: 'Age', dataIndex: 'age' },
  { title: 'Address', dataIndex: 'address' },
  { title: 'Action', key: 'x', render: () => linkCell('Delete') },
]
const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.bordered = true
  element.expandable = { expandedRowOffset: 3, expandedRowRender: record => record.description }
})`;

function renderExpandSticky(): HTMLElement {
  const data = [
    {key: 1, team: 'Team A', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park', description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.'},
    {key: 2, team: 'Team A', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park', description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.'},
    {key: 3, team: 'Team B', name: 'Not Expandable', age: 29, address: 'Jiangsu No. 1 Lake Park', description: 'This not expandable'},
    {key: 4, team: 'Team B', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park', description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.'},
  ];
  const host = table((element) => {
    element.columns = [
      {
        title: 'Team',
        dataIndex: 'team',
        key: 'team',
        width: 100,
        onCell: (_record, index = 0) => (index % 2 === 0 ? {rowSpan: 2} : {rowSpan: 0}),
      },
      EXPAND_COLUMN as TableColumn,
      {title: 'Name', dataIndex: 'name', key: 'name', width: 150},
      {title: 'Age', dataIndex: 'age', key: 'age'},
      {title: 'Address', dataIndex: 'address', key: 'address'},
      {title: 'Action', dataIndex: '', key: 'x', render: () => linkCell('Delete')},
    ];
    element.dataSource = data;
    element.bordered = true;
    element.expandable = {
      expandedRowOffset: 3,
      expandedRowRender: (record: any) => h('div', record.description),
    };
  });
  return stack().appendChild(host).parentElement!;
}

export const hiddenTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'hidden-columns',
  title: '隐藏列',
  description: '多选组切换 `column.hidden`，列定义重建后表格即时更新。',
  code: hiddenCode,
  render: renderHidden,
};

export const dragTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'drag-sorting',
  title: '拖拽排序',
  description: '`onRow` 返回 draggable 与 drop 回调，直接重排 dataSource。',
  code: dragCode,
  render: renderDrag,
};

export const dragHandlerTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'drag-sorting-handler',
  title: '拖拽手柄排序',
  description: '拖拽手柄列发起拖动，行 drop 时按 key 重排。',
  code: dragHandlerCode,
  render: renderDragHandler,
};

export const resizeTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'resizable-column',
  title: '可调整列宽',
  description: '`resizable` 拖动表头边缘；`resizeColumn` 事件把宽度写回 columns，可一键恢复。',
  code: resizeCode,
  render: renderResize,
};

export const editRowTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'edit-row',
  title: '行编辑',
  description: '渲染函数按 editingKey 切换输入控件；保存时校验 name / age / address。',
  code: editRowCode,
  render: renderEditRow,
};

export const editCellTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'edit-cell',
  title: '单元格编辑',
  description: '列 `onCell` 点击进入编辑；Enter 或失焦保存，操作列增删行。',
  code: editCellCode,
  render: renderEditCell,
};

export const ellipsisTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'ellipsis',
  title: '单元格省略',
  description: '`column.ellipsis` 按列宽自动省略。',
  code: ellipsisCode,
  render: renderEllipsis,
};

export const tooltipEllipsisTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'ellipsis-custom-tooltip',
  title: '自定义省略提示',
  description: '`ellipsis.showTitle=false` 关闭原生 title，改用 `antdwc-tooltip` 显示全文。',
  code: tooltipEllipsisCode,
  render: renderTooltipEllipsis,
};

export const expandTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'expand',
  title: '可展开',
  description: '`expandable.rowExpandable` 控制哪些行可展开，`expandedRowRender` 返回详情 VNode。',
  code: expandCode,
  render: renderExpand,
};

export const expandAllTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'expand-all',
  title: '展开全部',
  description: '`showExpandAll` 在展开列表头提供全部展开控件，只影响当前页可展开行。',
  code: expandAllCode,
  render: renderExpandAll,
};

export const expandStickyTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'expand-sticky',
  title: '展开子表格偏移',
  description: '`expandedRowOffset` 设置展开内容偏移；Team 列用 rowSpan 合并两行。',
  code: expandStickyCode,
  render: renderExpandSticky,
};
