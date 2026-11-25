import type {DemoDefinition} from '../../docs/demo/types';
import {h} from 'vue';
import {create} from '../../dom';
import {
  SELECTION_ALL,
  SELECTION_INVERT,
  SELECTION_NONE,
  changeHandler,
  linkCell,
  note,
  output,
  personColumns,
  people,
  stack,
  table,
  tableSlot,
  toolbar,
  type TableColumn,
} from './shared';
import './table-demo.css';

function selectedLabel(keys: Array<string | number>): string {
  return keys.length ? keys.map(String).join(', ') : 'none';
}

const nestedCode = `function expandedRowRender() {
  return h('antdwc-table', {
    columns: expandColumns,
    dataSource: expandData,
    pagination: false,
  })
}
const outer = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.expandable = {
    defaultExpandedRowKeys: ['0'],
    expandedRowRender,
  }
})`;

function renderNested(): HTMLElement {
  const expandColumns: TableColumn[] = [
    {title: 'Date', dataIndex: 'date', key: 'date'},
    {title: 'Name', dataIndex: 'name', key: 'name'},
    {
      title: 'Status',
      key: 'state',
      render: () => h('antdwc-badge', {status: 'success', text: 'Finished'}),
    },
    {title: 'Upgrade Status', dataIndex: 'upgradeNum', key: 'upgradeNum'},
    {
      title: 'Action',
      key: 'operation',
      render: () =>
        h('span', {class: 'table-demo-actions'}, [
          h('a', {href: 'javascript:void(0)'}, 'Pause'),
          h('a', {href: 'javascript:void(0)'}, 'Stop'),
          h('a', {href: 'javascript:void(0)'}, 'More ⌄'),
        ]),
    },
  ];
  const expandData = Array.from({length: 3}, (_, index) => ({
    key: String(index),
    date: '2014-12-24 23:12:00',
    name: 'This is production name',
    upgradeNum: 'Upgraded: 56',
  }));
  const columns: TableColumn[] = [
    {title: 'Name', dataIndex: 'name', key: 'name'},
    {title: 'Platform', dataIndex: 'platform', key: 'platform'},
    {title: 'Version', dataIndex: 'version', key: 'version'},
    {title: 'Upgraded', dataIndex: 'upgradeNum', key: 'upgradeNum'},
    {title: 'Creator', dataIndex: 'creator', key: 'creator'},
    {title: 'Date', dataIndex: 'createdAt', key: 'createdAt'},
    {title: 'Action', key: 'operation', render: () => linkCell('Publish')},
  ];
  const data = Array.from({length: 3}, (_, index) => ({
    key: String(index),
    name: 'Screen',
    platform: 'iOS',
    version: '10.3.4.5654',
    upgradeNum: 500,
    creator: 'Jack',
    createdAt: '2014-12-24 23:12:00',
  }));
  const body = stack();
  for (const size of [undefined, 'medium', 'small'] as const) {
    const host = table((element) => {
      element.columns = columns;
      element.dataSource = data;
      element.size = size;
      element.expandable = {
        defaultExpandedRowKeys: ['0'],
        expandedRowRender: () =>
          h('antdwc-table', {
            columns: expandColumns,
            dataSource: expandData,
            pagination: false,
          }),
      };
    });
    body.append(host);
  }
  return body;
}

const treeCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age', width: '12%' },
    { title: 'Address', dataIndex: 'address', width: '30%' },
  ]
  element.dataSource = treeData
  element.rowSelection = { checkStrictly, onChange: logSelection }
})
checkbox.addEventListener('antdwc-update-checked', event => {
  table.rowSelection = { ...table.rowSelection, checkStrictly: event.detail }
})`;

function renderTree(): HTMLElement {
  const treeData = [
    {
      key: 1,
      name: 'John Brown sr.',
      age: 60,
      address: 'New York No. 1 Lake Park',
      children: [
        {key: 11, name: 'John Brown', age: 42, address: 'New York No. 2 Lake Park'},
        {
          key: 12,
          name: 'John Brown jr.',
          age: 30,
          address: 'New York No. 3 Lake Park',
          children: [{key: 121, name: 'Jimmy Brown', age: 16, address: 'New York No. 3 Lake Park'}],
        },
        {
          key: 13,
          name: 'Jim Green sr.',
          age: 72,
          address: 'London No. 1 Lake Park',
          children: [
            {
              key: 131,
              name: 'Jim Green',
              age: 42,
              address: 'London No. 2 Lake Park',
              children: [
                {key: 1311, name: 'Jim Green jr.', age: 25, address: 'London No. 3 Lake Park'},
                {key: 1312, name: 'Jimmy Green sr.', age: 18, address: 'London No. 4 Lake Park'},
              ],
            },
          ],
        },
      ],
    },
    {key: 2, name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
  ];
  const strict = create('antdwc-switch', (element) => {
    element.checked = false;
  });
  const label = create('span', (element) => (element.textContent = 'CheckStrictly:'));
  const status = output('selected: none');
  let checkStrictly = false;
  const host = table((element) => {
    const selection = () => ({
      checkStrictly,
      onChange: (keys: Array<string | number>) => {
        status.textContent = `selected: ${selectedLabel(keys)}`;
      },
    });
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name'},
      {title: 'Age', dataIndex: 'age', key: 'age', width: '12%'},
      {title: 'Address', dataIndex: 'address', key: 'address', width: '30%'},
    ];
    element.dataSource = treeData;
    element.rowSelection = selection();
    strict.addEventListener('antdwc-update-checked', (event) => {
      checkStrictly = Boolean((event as CustomEvent).detail);
      strict.checked = checkStrictly;
      element.rowSelection = selection();
      status.textContent = `checkStrictly: ${checkStrictly}`;
    });
  });
  const body = stack();
  body.append(toolbar(label, strict, status), host);
  return body;
}

const rowSelectionCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.rowSelection = {
    type: selectionType,
    selectedRowKeys,
    onChange: keys => { selectedRowKeys = keys },
    getCheckboxProps: record => ({
      disabled: record.name === 'Disabled User',
      name: record.name,
    }),
  }
})`;

function rowSelectionDemo(withRowClick: boolean): HTMLElement {
  const selectionType = create('antdwc-radio-group', (element) => {
    element.options = [
      {label: 'Checkbox', value: 'checkbox'},
      {label: 'radio', value: 'radio'},
    ];
    element.value = 'checkbox';
  });
  const divider = create('antdwc-divider');
  const status = output('selected: none · click row to toggle');
  const rows = [
    ...people,
    {key: '4', name: 'Disabled User', age: 99, address: 'Sydney No. 1 Lake Park'},
  ];
  let type: 'checkbox' | 'radio' = 'checkbox';
  let selected: Array<string | number> = [];
  const isDisabled = (record: any) => record.name === 'Disabled User';
  const host = table((element) => {
    const sync = () => {
      element.rowSelection = {
        type,
        selectedRowKeys: selected,
        onChange: (keys: Array<string | number>) => {
          selected = keys;
          status.textContent = `selected: ${selectedLabel(selected)}`;
          sync();
        },
        getCheckboxProps: (record: any) => ({
          disabled: isDisabled(record),
          name: record.name,
        }),
      };
    };
    element.columns = [
      {...personColumns[0]!, render: text => linkCell(String(text))},
      personColumns[1]!,
      personColumns[2]!,
    ];
    element.dataSource = rows;
    sync();
    selectionType.addEventListener('antdwc-change', (event) => {
      type = (event as CustomEvent).detail?.target?.value ?? (event as CustomEvent).detail;
      selectionType.value = type;
      status.textContent = `selection: ${type} · selected: ${selectedLabel(selected)}`;
      sync();
    });
    if (withRowClick) {
      element.onRow = (record: any) => ({
        onClick: () => {
          if (isDisabled(record)) return;
          selected = type === 'radio'
            ? [record.key]
            : selected.includes(record.key)
              ? selected.filter(key => key !== record.key)
              : [...selected, record.key];
          status.textContent = `selected: ${selectedLabel(selected)}`;
          sync();
        },
      });
    }
  });
  const body = stack();
  body.append(selectionType, divider, host, status);
  return body;
}

const customSelectionCode = `const selections = [
  SELECTION_ALL,
  SELECTION_INVERT,
  SELECTION_NONE,
  { key: 'odd', text: 'Select Odd Row', onSelect: keys => selected = keys.filter((_, i) => i % 2 === 0) },
  { key: 'even', text: 'Select Even Row', onSelect: keys => selected = keys.filter((_, i) => i % 2 === 1) },
]
const table = create('antdwc-table', element => {
  element.rowSelection = { selectedRowKeys, onChange: keys => selected = keys, selections }
})`;

function renderCustomSelection(): HTMLElement {
  const status = output('selected: none');
  let selected: Array<string | number> = [];
  const data = Array.from({length: 46}, (_, index) => ({
    key: index,
    name: `Edward King ${index}`,
    age: 32,
    address: `London, Park Lane no. ${index}`,
  }));
  const host = table((element) => {
    const sync = () => {
      element.rowSelection = {
        selectedRowKeys: selected,
        onChange: (keys: Array<string | number>) => {
          selected = keys;
          status.textContent = `selected ${selected.length} of ${data.length}: ${selectedLabel(selected)}`;
          sync();
        },
        selections: [
          SELECTION_ALL,
          SELECTION_INVERT,
          SELECTION_NONE,
          {
            key: 'odd',
            text: 'Select Odd Row',
            onSelect: (keys: Array<string | number>) => {
              selected = keys.filter((_, index) => index % 2 === 0);
              status.textContent = `odd rows: ${selectedLabel(selected)}`;
              sync();
            },
          },
          {
            key: 'even',
            text: 'Select Even Row',
            onSelect: (keys: Array<string | number>) => {
              selected = keys.filter((_, index) => index % 2 === 1);
              status.textContent = `even rows: ${selectedLabel(selected)}`;
              sync();
            },
          },
        ],
      };
    };
    element.columns = personColumns;
    element.dataSource = data;
    sync();
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const operationCode = `const button = create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Reload'
  element.disabled = true
})
button.addEventListener('click', () => {
  button.loading = true
  setTimeout(() => {
    selected = []
    button.loading = false
    sync()
  }, 1000)
})
table.rowSelection = { selectedRowKeys: selected, onChange: keys => { selected = keys; sync() } }`;

function renderSelectionOperation(): HTMLElement {
  const status = output('Selected 0 items');
  let selected: Array<string | number> = [];
  let loading = false;
  const button = create('antdwc-button', (element) => {
    element.type = 'primary';
    element.textContent = 'Reload';
    element.disabled = true;
  });
  const data = Array.from({length: 46}, (_, index) => ({
    key: index,
    name: `Edward King ${index}`,
    age: 32,
    address: `London, Park Lane no. ${index}`,
  }));
  const host = table((element) => {
    const sync = () => {
      button.disabled = selected.length === 0 || loading;
      button.loading = loading;
      status.textContent = selected.length ? `Selected ${selected.length} items` : 'Selected 0 items';
      element.rowSelection = {
        selectedRowKeys: selected,
        onChange: (keys: Array<string | number>) => {
          selected = keys;
          sync();
        },
      };
    };
    button.addEventListener('click', () => {
      loading = true;
      sync();
      setTimeout(() => {
        selected = [];
        loading = false;
        element.dataSource = [...data];
        sync();
      }, 1000);
    });
    element.columns = personColumns;
    element.dataSource = data;
    sync();
  });
  const body = stack();
  body.append(toolbar(button, status), host);
  return body;
}

const resetCode = `const table = create('antdwc-table', element => {
  element.columns = buildColumns()
  element.dataSource = rows
})
table.addEventListener('antdwc-change', event => {
  const [, filters, sorter] = event.detail
  filteredInfo = filters
  sortedInfo = Array.isArray(sorter) ? sorter[0] : sorter
  table.columns = buildColumns()
})`;

function renderResetFilter(): HTMLElement {
  let filtered: Record<string, unknown> = {};
  let sorted: Record<string, any> = {};
  const status = output('filters: {} · sorter: none');
  const sortButton = create('antdwc-button', (element) => (element.textContent = 'Sort age'));
  const clearFilters = create('antdwc-button', (element) => (element.textContent = 'Clear filters'));
  const clearAll = create('antdwc-button', (element) => (element.textContent = 'Clear filters and sorters'));
  const data = [
    {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park'},
    {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park'},
    {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
    {key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park'},
  ];
  const host = table((element) => {
    const build = (): TableColumn[] => [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        filters: [
          {text: 'Joe', value: 'Joe'},
          {text: 'Jim', value: 'Jim'},
        ],
        filteredValue: (filtered.name as any) ?? null,
        onFilter: (value, record) => String(record.name).includes(String(value)),
        sorter: (a, b) => String(a.name).length - String(b.name).length,
        sortOrder: sorted.columnKey === 'name' ? sorted.order : null,
        ellipsis: true,
      },
      {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
        sorter: (a, b) => a.age - b.age,
        sortOrder: sorted.columnKey === 'age' ? sorted.order : null,
        ellipsis: true,
      },
      {
        title: 'Address',
        dataIndex: 'address',
        key: 'address',
        filters: [
          {text: 'London', value: 'London'},
          {text: 'New York', value: 'New York'},
        ],
        filteredValue: (filtered.address as any) ?? null,
        onFilter: (value, record) => String(record.address).includes(String(value)),
        sorter: (a, b) => String(a.address).length - String(b.address).length,
        ellipsis: true,
      },
    ];
    const sync = () => {
      element.columns = build();
      status.textContent = `filters: ${JSON.stringify(filtered)} · sorter: ${sorted.order ?? 'none'} ${sorted.columnKey ?? ''}`;
    };
    element.columns = build();
    element.dataSource = data;
    element.addEventListener('antdwc-change', changeHandler((_pagination, filters, sorter) => {
      filtered = filters;
      sorted = Array.isArray(sorter) ? (sorter[0] ?? {}) : (sorter ?? {});
      sync();
    }));
    sortButton.addEventListener('click', () => {
      sorted = {order: 'descend', columnKey: 'age'};
      sync();
    });
    clearFilters.addEventListener('click', () => {
      filtered = {};
      sync();
    });
    clearAll.addEventListener('click', () => {
      filtered = {};
      sorted = {};
      sync();
    });
  });
  const body = stack();
  body.append(toolbar(sortButton, clearFilters, clearAll), host, status);
  return body;
}

const virtualCode = `const table = create('antdwc-table', element => {
  element.virtual = true
  element.columns = columns
  element.dataSource = makeData(10000)
  element.scrollX = 2000
  element.scrollY = 400
  element.pagination = false
  element.rowKey = record => record.id
  element.rowSelection = { type: 'radio', columnWidth: 48 }
})
button.addEventListener('click', () => table.scrollTo({ index: 999 }))`;

function renderVirtual(): HTMLElement {
  const status = output('rows: 10000 · virtual: on');
  let count = 10000;
  const solidColumns: TableColumn[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 100,
      fixed: 'start',
    },
    {
      title: 'FistName',
      dataIndex: 'firstName',
      width: 120,
      fixed: 'start',
    },
    {
      title: 'LastName',
      dataIndex: 'lastName',
      width: 120,
      fixed: 'start',
    },
    {
      title: 'Group',
      key: 'group',
      width: 120,
      render: (_text, record) => `Group ${Math.floor(record.id / 4)}`,
      onCell: record => ({rowSpan: record.id % 4 === 0 ? 4 : 0}),
    },
    {
      title: 'Age',
      dataIndex: 'age',
      width: 100,
      onCell: record => ({colSpan: record.id % 4 === 0 ? 2 : 1}),
    },
    {
      title: 'Address 1',
      dataIndex: 'address1',
      onCell: record => ({colSpan: record.id % 4 === 0 ? 0 : 1}),
    },
    {title: 'Address 2', dataIndex: 'address2'},
    {title: 'Address 3', dataIndex: 'address3'},
    {title: 'Action', key: 'action', width: 150, fixed: 'end', render: () => linkCell('Action1')},
  ];
  const simpleColumns: TableColumn[] = [
    {title: 'ID', dataIndex: 'id', width: 100},
    {title: 'FistName', dataIndex: 'firstName', width: 120},
    {title: 'LastName', dataIndex: 'lastName'},
  ];
  let bordered = true;
  let fixed = true;
  let expanded = false;
  let empty = false;
  const switches: Array<{key: string; label: string}> = [
    {key: 'bordered', label: 'Bordered'},
    {key: 'fixed', label: 'Fixed'},
    {key: 'expanded', label: 'Expandable'},
    {key: 'empty', label: 'Empty'},
  ];
  const makeSwitch = (key: string, label: string, initial: boolean) => {
    const control = create('antdwc-switch', (element) => {
      element.checked = initial;
      element.checkedChildren = label;
      element.unCheckedChildren = label;
    });
    control.addEventListener('antdwc-update-checked', (event) => {
      const checked = Boolean((event as CustomEvent).detail);
      control.checked = checked;
      if (key === 'bordered') bordered = checked;
      if (key === 'fixed') fixed = checked;
      if (key === 'expanded') expanded = checked;
      if (key === 'empty') empty = checked;
      host.dataSource = getData(count);
      sync();
    });
    return control;
  };
  const countControl = create('antdwc-segmented', (element) => {
    element.options = [
      {label: 'None', value: 0},
      {label: 'Less', value: 4},
      {label: 'Lot', value: 10000},
    ];
    element.value = 10000;
  });
  const scrollButton = create('antdwc-button', (element) => (element.textContent = 'Scroll To index 999'));
  const data = () => (empty ? [] : getData(count));
  const getData = (length: number) =>
    Array.from({length}, (_, index) => ({
      id: index,
      firstName: `First_${index.toString(16)}`,
      lastName: `Last_${index.toString(16)}`,
      age: 25 + (index % 10),
      address1: `New York No. ${index} Lake Park`,
      address2: `London No. ${index} Lake Park`,
      address3: `Sydney No. ${index} Lake Park`,
    }));
  let host!: ReturnType<typeof table>;
  const sync = () => {
    host.bordered = bordered;
    host.columns = fixed ? solidColumns.map(column => ({...column, onCell: expanded ? undefined : column.onCell})) : simpleColumns;
    host.dataSource = data();
    host.virtual = true;
    host.scrollX = 2000;
    host.scrollY = 400;
    host.pagination = false;
    host.rowKey = (record: any) => record.id;
    host.expandable = expanded
      ? {columnWidth: 48, rowExpandable: (record: any) => record.id % 2 === 0, expandedRowRender: (record: any) => h('p', {class: 'table-demo-expanded'}, `🎉 Expanded ${record.address1}`)}
      : undefined;
    host.rowSelection = expanded ? undefined : {type: 'radio', columnWidth: 48};
    status.textContent = `rows: ${data().length} · fixed: ${fixed} · expanded: ${expanded} · empty: ${empty}`;
    scrollButton.style.display = data().length >= 999 ? '' : 'none';
  };
  host = table((element) => {
    element.virtual = true;
    element.scrollX = 2000;
    element.scrollY = 400;
    element.pagination = false;
    element.rowKey = (record: any) => record.id;
    element.rowSelection = {type: 'radio', columnWidth: 48};
  });
  const controls = toolbar(
    ...switches.map(({key, label}) => makeSwitch(key, label, key === 'bordered' || key === 'fixed')),
    countControl,
    scrollButton,
  );
  countControl.addEventListener('antdwc-change', (event) => {
    count = Number((event as CustomEvent).detail?.target?.value ?? (event as CustomEvent).detail);
    countControl.value = count;
    sync();
  });
  scrollButton.addEventListener('click', () => {
    host.scrollTo?.({index: 999});
  });
  sync();
  const body = stack();
  body.append(controls, host, status);
  return body;
}

const styleCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = data
  element.pagination = { pageSize: 3, simple: true }
  element.size = 'small'
  element.virtual = true
  element.scrollY = 300
  element.classes = { root: 'custom-table-root' }
  element.styles = { root: { padding: '10px' }, body: { cell: { outline: '1px dashed #ddd' } } }
})
table.append(slot('title', 'Table Object Styles'), slot('footer', 'Table Object Footer'))`;

function renderStyleClass(): HTMLElement {
  const columns = [
    {title: 'Name', dataIndex: 'name', key: 'name'},
    {title: 'Age', dataIndex: 'age', key: 'age'},
    {title: 'Address', dataIndex: 'address', key: 'address'},
    {title: 'Description', dataIndex: 'description', key: 'description'},
  ];
  const data = [
    {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park', description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.'},
    {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park', description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.'},
    {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park', description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.'},
    {key: '4', name: 'Disabled User', age: 99, address: 'Sydney No. 2 Lake Park', description: 'This user is disabled.'},
  ];
  const classes = {root: 'custom-table-root'};
  const objectStyles = {
    root: {padding: '10px', borderRadius: '8px'},
    pagination: {root: {padding: '10px'}},
    body: {row: {outline: '1px dashed rgba(226,225,225,0.1)'}, cell: {outline: '1px dashed rgba(226,225,225,0.1)'}},
  };
  const first = table((element) => {
    element.columns = columns;
    element.dataSource = data;
    element.pagination = {pageSize: 3, simple: true};
    element.size = 'small';
    element.virtual = true;
    element.scrollY = 300;
    element.classes = classes;
    element.styles = objectStyles;
    element.append(tableSlot('title', 'Table Object Styles'), tableSlot('footer', 'Table Object Footer'));
  });
  const second = table((element) => {
    element.columns = columns;
    element.dataSource = data;
    element.pagination = {pageSize: 3, simple: true};
    element.size = 'medium';
    element.classes = classes;
    element.styles = ((info: any) => {
      if (info?.props?.size === 'medium') {
        return {
          root: {color: '#e0e0e0', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)'},
          title: {backgroundImage: 'linear-gradient(90deg, #6a5acd, #836fff)', color: '#fff', padding: '12px 16px'},
          footer: {color: '#9ca3af'},
          header: {cell: {color: '#b8bdfd', padding: '12px 16px'}},
        };
      }
      return {};
    }) as any;
    element.append(tableSlot('title', 'Table Function Styles'), tableSlot('footer', 'Table Function Styles'));
  });
  const body = stack();
  body.append(first, second);
  return body;
}

type DemoControl =
  | {kind: 'switch'; label: string; key: string}
  | {kind: 'radio'; label: string; key: string; options: Array<{label: string; value: string}>};

const dynamicCode = `const table = create('antdwc-table', element => {
  element.columns = columns.map(column => ({ ...column, ellipsis }))
  element.dataSource = hasData ? rows : []
  element.bordered = bordered
  element.loading = loading
  element.size = size
  element.showHeader = showHeader
  element.expandable = expandableEnabled ? defaultExpandable : undefined
  element.rowSelection = rowSelectionEnabled ? {} : undefined
  element.scrollY = fixedHeader ? 240 : undefined
  element.scrollX = xScroll !== 'unset' ? '120vw' : undefined
  element.pagination = { placement: [top, bottom] }
})
// switches / radios write the variables and call sync()`;

function renderDynamicSettings(): HTMLElement {
  const columnsBase: TableColumn[] = [
    {title: 'Name', dataIndex: 'name'},
    {title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age},
    {
      title: 'Address',
      dataIndex: 'address',
      filters: [
        {text: 'London', value: 'London'},
        {text: 'New York', value: 'New York'},
      ],
      onFilter: (value, record) => String(record.address).indexOf(String(value)) === 0,
    },
    {
      title: 'Action',
      key: 'action',
      sorter: true,
      render: () =>
        h('span', {class: 'table-demo-actions'}, [
          h('a', {href: 'javascript:void(0)'}, 'Delete'),
          h('a', {href: 'javascript:void(0)'}, 'More actions ⌄'),
        ]),
    },
  ];
  const data = Array.from({length: 10}, (_, index) => ({
    key: index,
    name: 'John Brown',
    age: Number(`${index}2`),
    address: `New York No. ${index} Lake Park`,
    description: `My name is John Brown, I am ${index}2 years old, living in New York No. ${index} Lake Park.`,
  }));
  const state = {
    bordered: false,
    loading: false,
    size: 'large',
    expandable: true,
    showTitle: false,
    showHeader: true,
    showFooter: false,
    rowSelection: true,
    hasData: true,
    tableLayout: 'unset',
    top: 'none',
    bottom: 'bottomEnd',
    ellipsis: false,
    fixedHeader: false,
    xScroll: 'unset',
  };
  const status = output('large · no border · title off · header on · footer off');
  const controlBar = create('div', (element) => (element.className = 'table-demo-controls'));
  const titleSlot = tableSlot('title', 'Here is title');
  titleSlot.hidden = true;
  const footerSlot = tableSlot('footer', 'Here is footer');
  footerSlot.hidden = true;
  const controls: DemoControl[] = [
    {kind: 'switch', label: 'Bordered', key: 'bordered'},
    {kind: 'switch', label: 'loading', key: 'loading'},
    {kind: 'switch', label: 'Title', key: 'showTitle'},
    {kind: 'switch', label: 'Column Header', key: 'showHeader'},
    {kind: 'switch', label: 'Footer', key: 'showFooter'},
    {kind: 'switch', label: 'Expandable', key: 'expandable'},
    {kind: 'switch', label: 'Checkbox', key: 'rowSelection'},
    {kind: 'switch', label: 'Fixed Header', key: 'fixedHeader'},
    {kind: 'switch', label: 'Has Data', key: 'hasData'},
    {kind: 'switch', label: 'Ellipsis', key: 'ellipsis'},
    {kind: 'radio', label: 'Size', key: 'size', options: [{label: 'Large', value: 'large'}, {label: 'Medium', value: 'medium'}, {label: 'Small', value: 'small'}]},
    {kind: 'radio', label: 'Table Scroll', key: 'xScroll', options: [{label: 'Unset', value: 'unset'}, {label: 'Scroll', value: 'scroll'}, {label: 'Fixed Columns', value: 'fixed'}]},
    {kind: 'radio', label: 'Table Layout', key: 'tableLayout', options: [{label: 'Unset', value: 'unset'}, {label: 'Fixed', value: 'fixed'}]},
    {kind: 'radio', label: 'Pagination Top', key: 'top', options: [{label: 'TopStart', value: 'topStart'}, {label: 'TopCenter', value: 'topCenter'}, {label: 'TopEnd', value: 'topEnd'}, {label: 'None', value: 'none'}]},
    {kind: 'radio', label: 'Pagination Bottom', key: 'bottom', options: [{label: 'BottomStart', value: 'bottomStart'}, {label: 'BottomCenter', value: 'bottomCenter'}, {label: 'BottomEnd', value: 'bottomEnd'}, {label: 'None', value: 'none'}]},
  ];
  let host!: ReturnType<typeof table>;
  const sync = () => {
    const tableColumns = columnsBase.map((column, index) => ({
      ...column,
      ellipsis: state.ellipsis,
      fixed: state.xScroll === 'fixed' ? (index === 0 ? 'start' : index === columnsBase.length - 1 ? 'end' : undefined) : undefined,
    }));
    host.bordered = state.bordered;
    host.loading = state.loading;
    host.size = state.size as any;
    host.showHeader = state.showHeader;
    host.tableLayout = state.tableLayout === 'unset' ? undefined : 'fixed';
    host.columns = tableColumns as TableColumn[];
    host.dataSource = state.hasData ? data : [];
    host.expandable = state.expandable
      ? {expandedRowRender: (record: any) => record.description}
      : undefined;
    host.rowSelection = state.rowSelection ? {} : undefined;
    host.scrollY = state.fixedHeader ? 240 : undefined;
    host.scrollX = state.xScroll !== 'unset' ? '120vw' : undefined;
    host.pagination = {placement: [state.top, state.bottom]};
    titleSlot.hidden = !state.showTitle;
    footerSlot.hidden = !state.showFooter;
    host.styles = {
      title: {display: state.showTitle ? '' : 'none'},
      footer: {display: state.showFooter ? '' : 'none'},
    };
    status.textContent = `${state.size} · ${state.bordered ? 'bordered' : 'plain'} · title ${state.showTitle ? 'on' : 'off'} · header ${state.showHeader ? 'on' : 'off'} · footer ${state.showFooter ? 'on' : 'off'}`;
  };
  host = table((element) => {
    element.columns = columnsBase;
    element.dataSource = data;
    element.expandable = {expandedRowRender: (record: any) => record.description};
    element.rowSelection = {};
    element.pagination = {placement: ['none', 'bottomEnd']};
    element.append(titleSlot, footerSlot);
  });
  for (const control of controls) {
    const wrap = create('div', (element) => (element.className = 'table-demo-control'));
    const label = create('span', (element) => {
      element.className = 'table-demo-control-label';
      element.textContent = control.label;
    });
    if (control.kind === 'switch') {
      const input = create('antdwc-switch', (element) => {
        element.checked = Boolean(state[control.key as keyof typeof state]);
      });
      input.addEventListener('antdwc-update-checked', (event) => {
        const checked = Boolean((event as CustomEvent).detail);
        input.checked = checked;
        (state as any)[control.key] = checked;
        sync();
      });
      wrap.append(label, input);
    } else {
      const radio = create('antdwc-radio-group', (element) => {
        element.options = control.options;
        element.value = String(state[control.key as keyof typeof state]);
      });
      radio.addEventListener('antdwc-change', (event) => {
        const value = (event as CustomEvent).detail?.target?.value ?? (event as CustomEvent).detail;
        radio.value = value;
        (state as any)[control.key] = value;
        sync();
      });
      wrap.append(label, radio);
    }
    controlBar.append(wrap);
  }
  sync();
  const body = stack();
  body.append(controlBar, host, status);
  return body;
}

const cellSlotCode = `const columns = [
  { title: h('span', { class: 'header-strong' }, 'Name'), dataIndex: 'name', render: text => h('a', text) },
  { title: 'Age', dataIndex: 'age' },
  { title: 'Address', dataIndex: 'address' },
  { title: 'Action', key: 'action', render: (_, record) => h('a', { onClick: () => handleAction(record) }, 'Action') },
]
const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
})`;

function renderCellSlot(): HTMLElement {
  const status = output('action: none');
  const handle = (record: any) => {
    status.textContent = `action: ${record.name}`;
  };
  const host = table((element) => {
    element.columns = [
      {
        title: h('span', {class: 'table-demo-header-strong'}, 'Name'),
        dataIndex: 'name',
        key: 'name',
        render: text => h('a', {href: 'javascript:void(0)', onClick: () => handle({name: text})}, String(text)),
      },
      {title: 'Age', dataIndex: 'age', key: 'age'},
      {title: 'Address', dataIndex: 'address', key: 'address'},
      {
        title: 'Action',
        key: 'action',
        render: (_text, record) =>
          h('a', {href: 'javascript:void(0)', onClick: () => handle(record)}, 'Action'),
      },
    ];
    element.dataSource = people;
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const semanticCode = `const table = create('antdwc-table', element => {
  element.bordered = true
  element.size = 'medium'
  element.pagination = { pageSize: 3 }
  element.columns = groupedColumns
  element.dataSource = rows
  element.classes = {
    root: 'table-demo-semantic-root',
    header: { cell: 'table-demo-semantic-header-cell' },
    body: { cell: 'table-demo-semantic-body-cell' },
    title: 'table-demo-semantic-title',
    footer: 'table-demo-semantic-footer',
  }
})
table.append(tableSlot('title', 'table title'), tableSlot('footer', 'table footer'))`;

function renderSemantic(): HTMLElement {
  const host = table((element) => {
    element.bordered = true;
    element.size = 'medium';
    element.pagination = {pageSize: 3};
    element.columns = [
      {
        title: 'Personal Info',
        children: [
          {title: 'Name', dataIndex: 'name', key: 'name'},
          {title: 'Age', dataIndex: 'age', key: 'age'},
        ],
      },
      {title: 'Address', dataIndex: 'address', key: 'address'},
    ];
    element.dataSource = [
      {key: '1', name: 'thinkasany', age: 24, address: 'New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '4', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '5', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '6', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
    ];
    element.classes = {
      root: 'table-demo-semantic-root',
      header: {cell: 'table-demo-semantic-header-cell'},
      body: {cell: 'table-demo-semantic-body-cell'},
      title: 'table-demo-semantic-title',
      footer: 'table-demo-semantic-footer',
    };
    element.append(tableSlot('title', 'table title'), tableSlot('footer', 'table footer'));
  });
  return stack().appendChild(host).parentElement!;
}

export const nestedTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'nested-table',
  title: '嵌套表格',
  description: '展开行返回内嵌 `antdwc-table`，默认展开第一行；三种尺寸并排。',
  code: nestedCode,
  render: renderNested,
};

export const treeTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'tree-data',
  title: '树形数据',
  description: '数据带 `children` 自动成树；`rowSelection.checkStrictly` 由开关切换。',
  code: treeCode,
  render: renderTree,
};

export const rowSelectionTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'row-selection',
  title: '行选择',
  description: '`rowSelection` 的类型在 checkbox/radio 之间切换；禁用行不可选。',
  code: rowSelectionCode,
  render: () => rowSelectionDemo(false),
};

export const rowSelectionClickTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'row-selection-row-click',
  title: '点击行选中',
  description: '`onRow.onClick` 切换选中；radio 模式替换选中项，禁用行不响应。',
  code: rowSelectionCode,
  render: () => rowSelectionDemo(true),
};

export const customSelectionTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'row-selection-custom',
  title: '自定义选择项',
  description: '`rowSelection.selections` 组合全选 / 反选 / 清空与奇偶行选择器。',
  code: customSelectionCode,
  render: renderCustomSelection,
};

export const selectionOperationTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'row-selection-and-operation',
  title: '选择和操作',
  description: '选中后启用 Reload；加载 1 秒后清空选择并恢复数据。',
  code: operationCode,
  render: renderSelectionOperation,
};

export const resetFilterTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'reset-filter',
  title: '可控筛选和排序',
  description: '`filteredValue` / `sortOrder` 受控；三个按钮分别设置排序、清筛选、清全部。',
  code: resetCode,
  render: renderResetFilter,
};

export const virtualTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'virtual-list',
  title: '虚拟滚动',
  description: '`virtual` 配合 `scrollX/scrollY`；开关切换边框、固定列、展开、空数据与行数。',
  code: virtualCode,
  render: renderVirtual,
};

export const styleClassTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'style-class',
  title: '语义化样式',
  description: '`classes` 与 `styles` 同时支持对象和函数；标题/页脚用命名 slot。',
  code: styleCode,
  render: renderStyleClass,
};

export const dynamicSettingsTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'dynamic-settings',
  title: '动态控制',
  description: '开关与单选实时改写边框、加载、尺寸、展开、选择、滚动、分页位置等配置。',
  code: dynamicCode,
  render: renderDynamicSettings,
};

export const cellSlotTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'cell-slot',
  title: '单元格插槽',
  description: '表头用 column.title 的 VNode，单元格用 column.render，实现 headerCell/bodyCell 等价效果。',
  code: cellSlotCode,
  render: renderCellSlot,
};

export const semanticTableDemo: DemoDefinition = {
  component: 'table',
  slug: '_semantic',
  title: '语义化结构',
  description: '`classes` 给 root / header.cell / body.cell / title / footer 挂语义 class。',
  code: semanticCode,
  render: renderSemantic,
};
