import type {DemoDefinition} from '../../docs/demo/types';
import {h} from 'vue';
import {create} from '../../dom';
import {
  EXPAND_COLUMN,
  SELECTION_COLUMN,
  changeHandler,
  linkCell,
  output,
  personColumns,
  people,
  stack,
  summaryFooter,
  table,
  type TableColumn,
} from './shared';

const responsiveCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name (all screens)', dataIndex: 'name' },
    { title: 'Age (medium screen or bigger)', dataIndex: 'age', responsive: ['md'] },
    { title: 'Address (large screen or bigger)', dataIndex: 'address', responsive: ['lg'] },
  ]
  element.dataSource = rows
})`;

function renderResponsive(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {...personColumns[0]!, title: 'Name (all screens)', render: text => linkCell(String(text))},
      {...personColumns[1]!, title: 'Age (medium screen or bigger)', responsive: ['md']},
      {...personColumns[2]!, title: 'Address (large screen or bigger)', responsive: ['lg']},
    ];
    element.dataSource = [people[0]!];
  });
  return stack().appendChild(host).parentElement!;
}

const groupCode = `const table = create('antdwc-table', element => {
  element.columns = groupedColumns
  element.dataSource = rows
  element.bordered = true
  element.scrollX = 'calc(700px + 50%)'
  element.scrollY = 235
})`;

function renderGrouping(): HTMLElement {
  const columns: TableColumn[] = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 100,
      fixed: 'start',
      filters: [
        {text: 'Joe', value: 'Joe'},
        {text: 'John', value: 'John'},
      ],
      onFilter: (value, record) => record.name.indexOf(String(value)) === 0,
    },
    {
      title: 'Other',
      children: [
        {
          title: 'Age',
          dataIndex: 'age',
          key: 'age',
          width: 150,
          sorter: (a, b) => a.age - b.age,
        },
        {
          title: 'Address',
          children: [
            {title: 'Street', dataIndex: 'street', key: 'street', width: 150},
            {
              title: 'Block',
              children: [
                {title: 'Building', dataIndex: 'building', key: 'building', width: 100},
                {title: 'Door No.', dataIndex: 'number', key: 'number', width: 100},
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Company',
      children: [
        {title: 'Company Address', dataIndex: 'companyAddress', key: 'companyAddress', width: 200},
        {title: 'Company Name', dataIndex: 'companyName', key: 'companyName'},
      ],
    },
    {title: 'Gender', dataIndex: 'gender', key: 'gender', width: 80, fixed: 'end'},
  ];
  const host = table((element) => {
    element.columns = columns;
    element.dataSource = Array.from({length: 100}, (_, index) => ({
      key: String(index),
      name: 'John Brown',
      age: index + 1,
      street: 'Lake Park',
      building: 'C',
      number: 2035,
      companyAddress: 'Lake Street 42',
      companyName: 'SoftLake Co',
      gender: 'M',
    }));
    element.bordered = true;
    element.size = 'medium';
    element.scrollX = 'calc(700px + 50%)';
    element.scrollY = 235;
  });
  return stack().appendChild(host).parentElement!;
}

const colspanCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'RowHead', dataIndex: 'key', rowScope: 'row' },
    { title: 'Name', render: text => h('a', text), onCell: (_, i) => ({ colSpan: i === 1 ? 5 : 1 }) },
    { title: 'Age', onCell: skipSecond },
    { title: 'Home phone', colSpan: 2, onCell: mergeHomePhone },
    { title: 'Phone', colSpan: 0, onCell: skipSecond },
    { title: 'Address', onCell: skipSecond },
  ]
  element.dataSource = rows
  element.bordered = true
})`;

function renderColspan(): HTMLElement {
  const skipSecond = (_record: unknown, index?: number) => (index === 1 ? {colSpan: 0} : {});
  const columns: TableColumn[] = [
    {title: 'RowHead', dataIndex: 'key', rowScope: 'row'},
    {
      title: 'Name',
      dataIndex: 'name',
      render: text => linkCell(String(text)),
      onCell: (_record, index) => ({colSpan: index === 1 ? 5 : 1}),
    },
    {title: 'Age', dataIndex: 'age', onCell: skipSecond},
    {
      title: 'Home phone',
      colSpan: 2,
      dataIndex: 'tel',
      onCell: (_record, index) => {
        if (index === 3) return {rowSpan: 2};
        if (index === 4) return {rowSpan: 0};
        if (index === 1) return {colSpan: 0};
        return {};
      },
    },
    {title: 'Phone', colSpan: 0, dataIndex: 'phone', onCell: skipSecond},
    {title: 'Address', dataIndex: 'address', onCell: skipSecond},
  ];
  const host = table((element) => {
    element.columns = columns;
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, tel: '0571-22098909', phone: 18889898989, address: 'New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, tel: '0571-22098333', phone: 18889898888, address: 'London No. 1 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, tel: '0575-22098909', phone: 18900010002, address: 'Sydney No. 1 Lake Park'},
      {key: '4', name: 'Jim Red', age: 18, tel: '0575-22098909', phone: 18900010002, address: 'London No. 2 Lake Park'},
      {key: '5', name: 'Jake White', age: 18, tel: '0575-22098909', phone: 18900010002, address: 'Dublin No. 2 Lake Park'},
    ];
    element.bordered = true;
  });
  return stack().appendChild(host).parentElement!;
}

const summaryCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = data
  element.pagination = false
  element.summary = pageData => [
    h('tr', { class: 'ant-table-summary-row' }, [
      h('td', { class: 'ant-table-cell' }, 'Total'),
      h('td', { class: 'ant-table-cell' }, pageData.reduce((sum, item) => sum + item.borrow, 0)),
      h('td', { class: 'ant-table-cell' }, pageData.reduce((sum, item) => sum + item.repayment, 0)),
    ]),
    h('tr', { class: 'ant-table-summary-row' }, [
      h('td', { class: 'ant-table-cell' }, 'Balance'),
      h('td', { class: 'ant-table-cell', colSpan: 2 }, balance),
    ]),
  ]
})`;

function renderSummary(): HTMLElement {
  const columns: TableColumn[] = [
    {title: 'Name', dataIndex: 'name', key: 'name'},
    {title: 'Borrow', dataIndex: 'borrow', key: 'borrow'},
    {title: 'Repayment', dataIndex: 'repayment', key: 'repayment'},
  ];
  const data = [
    {key: '1', name: 'John Brown', borrow: 10, repayment: 33},
    {key: '2', name: 'Jim Green', borrow: 100, repayment: 0},
    {key: '3', name: 'Joe Black', borrow: 10, repayment: 10},
    {key: '4', name: 'Jim Red', borrow: 75, repayment: 45},
  ];
  const first = table((element) => {
    element.columns = columns;
    element.dataSource = data;
    element.pagination = false;
    element.bordered = true;
    element.summary = pageData => {
      const borrow = pageData.reduce((sum, item) => sum + Number(item.borrow), 0);
      const repayment = pageData.reduce((sum, item) => sum + Number(item.repayment), 0);
      const balance = borrow - repayment;
      return summaryFooter([
        {
          cells: [
            {text: 'Total'},
            {text: String(borrow), className: 'table-demo-summary-danger'},
            {text: String(repayment)},
          ],
        },
        {cells: [{text: 'Balance'}, {text: String(balance), colSpan: 2, className: 'table-demo-summary-danger'}]},
      ]);
    };
  });
  const fixedData = Array.from({length: 20}, (_, index) => ({
    key: index,
    name: ['Light', 'Bamboo', 'Little'][index % 3]!,
    description: 'Everything that has a beginning, has an end.',
  }));
  const fixed = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', fixed: true, width: 100},
      {title: 'Description', dataIndex: 'description'},
    ];
    element.dataSource = fixedData;
    element.pagination = false;
    element.bordered = true;
    element.scrollX = 2000;
    element.scrollY = 500;
    element.summary = () =>
      summaryFooter(
        [
          {cells: [{text: 'Summary'}, {text: 'This is a summary content'}]},
        ],
        true,
      );
  });
  const body = stack();
  body.append(first, fixed);
  return body;
}

const emptyCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = []
})
table.append(slot('emptyText', 'No data yet'))`;

function renderEmpty(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name'},
      {title: 'Age', dataIndex: 'age', key: 'age'},
    ];
    element.dataSource = [];
  });
  host.append(
    create('span', (element) => {
      element.slot = 'emptyText';
      element.className = 'table-demo-empty';
      element.textContent = 'No data yet';
    }),
  );
  return stack().appendChild(host).parentElement!;
}

function filterPanel(onSearch: (text: string, dataIndex: string) => void) {
  return (props: any) =>
    h('div', {class: 'table-demo-filter-panel', onKeydown: (event: KeyboardEvent) => event.stopPropagation()}, [
      h('input', {
        class: 'table-demo-filter-input',
        value: String(props.selectedKeys?.[0] || ''),
        placeholder: 'Search name',
        onInput: (event: Event) => {
          const value = (event.target as HTMLInputElement).value;
          props.setSelectedKeys?.(value ? [value] : []);
        },
        onKeydown: (event: KeyboardEvent) => {
          if (event.key === 'Enter') {
            onSearch(String(props.selectedKeys?.[0] || ''), String(props.column?.dataIndex ?? ''));
            props.confirm?.();
          }
        },
      }),
      h('div', {class: 'table-demo-filter-actions'}, [
        h('button', {class: 'table-demo-filter-button', onClick: () => {
          onSearch(String(props.selectedKeys?.[0] || ''), String(props.column?.dataIndex ?? ''));
          props.confirm?.();
        }}, 'Search'),
        h('button', {class: 'table-demo-filter-button', onClick: () => {
          props.clearFilters?.();
          onSearch('', String(props.column?.dataIndex ?? ''));
        }}, 'Reset'),
        h('a', {href: 'javascript:void(0)', onClick: () => props.close?.()}, 'Close'),
      ]),
    ]);
}

const filterPanelCode = `const columns = [{
  dataIndex: 'name',
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) =>
    h('div', { class: 'filter-panel' }, [
      h('input', { value: selectedKeys[0], onInput: event => setSelectedKeys([event.target.value]) }),
      h('button', { onClick: confirm }, 'Search'),
      h('button', { onClick: clearFilters }, 'Reset'),
    ]),
}]
const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
})`;

function renderFilterPanel(): HTMLElement {
  let searchText = '';
  let searchedColumn = '';
  const host = table((element) => {
    const highlight = (text: unknown, dataIndex: string) => {
      const raw = String(text ?? '');
      if (searchedColumn !== dataIndex || !searchText) return raw;
      const at = raw.toLowerCase().indexOf(searchText.toLowerCase());
      if (at < 0) return raw;
      return [
        raw.slice(0, at),
        h('mark', {class: 'table-demo-highlight'}, raw.slice(at, at + searchText.length)),
        raw.slice(at + searchText.length),
      ];
    };
    const searchable = (column: TableColumn): TableColumn => ({
      ...column,
      filterDropdown: filterPanel((text, dataIndex) => {
        searchText = text;
        searchedColumn = dataIndex;
        element.columns = (element.columns ?? []).map(column => ({...column}));
      }),
      onFilter: (value: any, record: any) =>
        String(record[column.dataIndex as string]).toLowerCase().includes(String(value).toLowerCase()),
      render: (text: unknown) => highlight(text, String(column.dataIndex ?? '')),
    });
    element.columns = [
      searchable({title: 'Name', dataIndex: 'name', key: 'name', width: '30%'}),
      searchable({title: 'Age', dataIndex: 'age', key: 'age', width: '20%'}),
      searchable({
        title: 'Address',
        dataIndex: 'address',
        key: 'address',
        sorter: (a, b) => String(a.address).length - String(b.address).length,
        sortDirections: ['descend', 'ascend'],
      }),
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park'},
      {key: '2', name: 'Joe Black', age: 42, address: 'London No. 1 Lake Park'},
      {key: '3', name: 'Jim Green', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park'},
    ];
  });
  return stack().appendChild(host).parentElement!;
}

const filterCloseCode = `const columns = [{
  dataIndex: 'name',
  filterDropdown: ({ selectedKeys, setSelectedKeys, confirm, clearFilters }) =>
    h('div', { class: 'filter-panel' }, [
      h('input', { value: selectedKeys[0], onInput: e => setSelectedKeys([e.target.value]) }),
      h('button', { onClick: () => confirm() }, 'Apply'),
      h('button', { onClick: () => clearFilters?.({ confirm: true }) }, 'Reset'),
    ]),
}]
const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
})
table.addEventListener('antdwc-change', event => {
  const [, filters] = event.detail
  appliedFilter = filters.name?.join(', ') ?? ''
})`;

function renderFilterClose(): HTMLElement {
  const status = output('Change events: 0 · Applied filter: none');
  let changeCount = 0;
  let applied = '';
  const host = table((element) => {
    element.columns = [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        onFilter: (value, record) => String(record.name).includes(String(value)),
        filterDropdown: (props: any) =>
          h('div', {class: 'table-demo-filter-panel', onKeydown: (event: KeyboardEvent) => event.stopPropagation()}, [
            h('input', {
              class: 'table-demo-filter-input',
              placeholder: 'Stage a name',
              value: String(props.selectedKeys?.[0] || ''),
              onInput: (event: Event) => {
                const value = (event.target as HTMLInputElement).value;
                props.setSelectedKeys?.(value ? [value] : []);
              },
            }),
            h('div', {class: 'table-demo-filter-actions'}, [
              h('button', {class: 'table-demo-filter-button', onClick: () => props.confirm?.()}, 'Apply'),
              h('button', {
                class: 'table-demo-filter-button',
                onClick: () => props.clearFilters?.({confirm: true, closeDropdown: true}),
              }, 'Reset'),
            ]),
          ]),
      },
      {title: 'Age', dataIndex: 'age', key: 'age'},
    ];
    element.dataSource = [
      {key: '1', name: 'John', age: 32},
      {key: '2', name: 'Jim', age: 42},
      {key: '3', name: 'Joe', age: 22},
    ];
    element.pagination = false;
    element.addEventListener(
      'antdwc-change',
      changeHandler((_pagination, filters) => {
        changeCount += 1;
        const nameFilter = filters.name;
        applied = Array.isArray(nameFilter) ? nameFilter.map(String).join(', ') : '';
        status.textContent = `Change events: ${changeCount} · Applied filter: ${applied || 'none'}`;
      }),
    );
  });
  const body = stack();
  body.append(status, host);
  return body;
}

const filterSearchCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', filters, filterMode: 'tree', filterSearch: true, onFilter },
    { title: 'Age', sorter: (a, b) => a.age - b.age },
    { title: 'Address', filters, filterSearch: true, onFilter },
  ]
  element.dataSource = rows
})`;

function renderFilterSearch(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {
        title: 'Name',
        dataIndex: 'name',
        filters: [
          {text: 'Joe', value: 'Joe'},
          {text: 'Category 1', value: 'Category 1'},
          {text: 'Category 2', value: 'Category 2'},
        ],
        filterMode: 'tree',
        filterSearch: true,
        onFilter: (value, record) => String(record.name).startsWith(String(value)),
        width: '30%',
      },
      {title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age},
      {
        title: 'Address',
        dataIndex: 'address',
        filters: [
          {text: 'London', value: 'London'},
          {text: 'New York', value: 'New York'},
        ],
        onFilter: (value, record) => String(record.address).startsWith(String(value)),
        filterSearch: true,
        width: '40%',
      },
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park'},
    ];
  });
  return stack().appendChild(host).parentElement!;
}

const filterTreeCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', filters: treeFilters, filterMode: 'tree', filterSearch: true },
    { title: 'Age', sorter: (a, b) => a.age - b.age },
    { title: 'Address', filters: cityFilters, onFilter },
  ]
  element.dataSource = rows
})`;

function renderFilterTree(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {
        title: 'Name',
        dataIndex: 'name',
        filters: [
          {text: 'Joe', value: 'Joe'},
          {
            text: 'Category 1',
            value: 'Category 1',
            children: [
              {text: 'Yellow', value: 'Yellow'},
              {text: 'Pink', value: 'Pink'},
            ],
          },
          {
            text: 'Category 2',
            value: 'Category 2',
            children: [
              {text: 'Green', value: 'Green'},
              {text: 'Black', value: 'Black'},
            ],
          },
        ],
        filterMode: 'tree',
        filterSearch: true,
        onFilter: (value, record) => String(record.name).includes(String(value)),
        width: '30%',
      },
      {title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age},
      {
        title: 'Address',
        dataIndex: 'address',
        filters: [
          {text: 'London', value: 'London'},
          {text: 'New York', value: 'New York'},
        ],
        onFilter: (value, record) => String(record.address).startsWith(String(value)),
        filterSearch: true,
        width: '40%',
      },
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park'},
    ];
  });
  return stack().appendChild(host).parentElement!;
}

const headCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', filters, sorter: (a, b) => a.name.length - b.name.length, sortDirections: ['descend'] },
    { title: 'Age', defaultSortOrder: 'descend', sorter: (a, b) => a.age - b.age },
    { title: 'Address', filters, onFilter },
  ]
  element.dataSource = rows
  element.showSorterTooltip = { target: 'sorter-icon' }
})`;

function renderHead(): HTMLElement {
  const log = output('filter / sort: none');
  const host = table((element) => {
    element.columns = [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        showSorterTooltip: {target: 'full-header'},
        filters: [
          {text: 'Joe', value: 'Joe'},
          {text: 'Jim', value: 'Jim'},
          {
            text: 'Submenu',
            value: 'Submenu',
            children: [
              {text: 'Green', value: 'Green'},
              {text: 'Black', value: 'Black'},
            ],
          },
        ],
        onFilter: (value, record) => String(record.name).indexOf(String(value)) === 0,
        sorter: (a, b) => String(a.name).length - String(b.name).length,
        sortDirections: ['descend'],
      },
      {title: 'Age', dataIndex: 'age', key: 'age', defaultSortOrder: 'descend', sorter: (a, b) => a.age - b.age},
      {
        title: 'Address',
        dataIndex: 'address',
        key: 'address',
        filters: [
          {text: 'London', value: 'London'},
          {text: 'New York', value: 'New York'},
        ],
        onFilter: (value, record) => String(record.address).indexOf(String(value)) === 0,
      },
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park'},
      {key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park'},
      {key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park'},
      {key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park'},
    ];
    element.showSorterTooltip = {target: 'sorter-icon'} as any;
    element.addEventListener(
      'antdwc-change',
      changeHandler((_pagination, filters, sorter) => {
        const active = Array.isArray(sorter) ? sorter[0] : sorter;
        log.textContent = `filter: ${JSON.stringify(filters)} · sort: ${String(active?.order ?? 'none')} / ${String(active?.columnKey ?? '')}`;
      }),
    );
  });
  const body = stack();
  body.append(host, log);
  return body;
}

const multipleSorterCode = `const table = create('antdwc-table', element => {
  element.columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Chinese Score', sorter: { compare: (a, b) => a.chinese - b.chinese, multiple: 3 } },
    { title: 'Math Score', sorter: { compare: (a, b) => a.math - b.math, multiple: 2 } },
    { title: 'English Score', sorter: { compare: (a, b) => a.english - b.english, multiple: 1 } },
  ]
  element.dataSource = rows
})`;

function renderMultipleSorter(): HTMLElement {
  const status = output('sort priority: none');
  const host = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name'},
      {title: 'Chinese Score', dataIndex: 'chinese', key: 'chinese', sorter: {compare: (a, b) => a.chinese - b.chinese, multiple: 3}},
      {title: 'Math Score', dataIndex: 'math', key: 'math', sorter: {compare: (a, b) => a.math - b.math, multiple: 2}},
      {title: 'English Score', dataIndex: 'english', key: 'english', sorter: {compare: (a, b) => a.english - b.english, multiple: 1}},
    ];
    element.dataSource = [
      {key: '1', name: 'John Brown', chinese: 98, math: 60, english: 70},
      {key: '2', name: 'Jim Green', chinese: 98, math: 66, english: 89},
      {key: '3', name: 'Joe Black', chinese: 98, math: 90, english: 70},
      {key: '4', name: 'Jim Red', chinese: 88, math: 99, english: 89},
    ];
    element.addEventListener(
      'antdwc-change',
      changeHandler((_pagination, _filters, sorter) => {
        const list = Array.isArray(sorter) ? sorter : sorter ? [sorter] : [];
        status.textContent = `sort priority: ${list.map(item => `${item.columnKey}:${item.order}`).join(' / ') || 'none'}`;
      }),
    );
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const orderColumnCode = `const columns = [
  { title: 'Name', dataIndex: 'name' },
  EXPAND_COLUMN,
  { title: 'Age', dataIndex: 'age' },
  SELECTION_COLUMN,
  { title: 'Address', dataIndex: 'address' },
]
const table = create('antdwc-table', element => {
  element.columns = columns
  element.rowSelection = {}
  element.expandable = { expandedRowRender: record => record.description }
  element.dataSource = rows
})`;

function renderOrderColumn(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name'},
      EXPAND_COLUMN as TableColumn,
      {title: 'Age', dataIndex: 'age', key: 'age'},
      SELECTION_COLUMN as TableColumn,
      {title: 'Address', dataIndex: 'address', key: 'address'},
    ];
    element.rowSelection = {};
    element.expandable = {expandedRowRender: (record: any) => record.description};
    element.dataSource = [
      {key: 1, name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park', description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.'},
      {key: 2, name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park', description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.'},
      {key: 3, name: 'Not Expandable', age: 29, address: 'Jiangsu No. 1 Lake Park', description: 'This not expandable'},
      {key: 4, name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park', description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.'},
    ];
  });
  return stack().appendChild(host).parentElement!;
}

export const responsiveTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'responsive',
  title: '响应式',
  description: '`responsive` 按栅格断点显示/隐藏列。',
  code: responsiveCode,
  render: renderResponsive,
};

export const groupingTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'grouping-columns',
  title: '分组表头',
  description: '`columns[n].children` 渲染分组表头；固定列、筛选、排序与二维滚动同时存在。',
  code: groupCode,
  render: renderGrouping,
};

export const colspanTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'colspan-rowspan',
  title: '单元格合并',
  description: '`onCell` 返回 `colSpan` / `rowSpan`，值为 0 的单元格不渲染。',
  code: colspanCode,
  render: renderColspan,
};

export const summaryTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'summary',
  title: '总结栏',
  description: '`summary` 接收当前页数据并返回 tr；第二张表用固定总结栏与 500px 表体。',
  code: summaryCode,
  render: renderSummary,
};

export const emptyTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'custom-empty',
  title: '自定义空数据',
  description: '`emptyText` 命名 slot 替换默认空状态。',
  code: emptyCode,
  render: renderEmpty,
};

export const filterPanelTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'custom-filter-panel',
  title: '自定义筛选面板',
  description: '`filterDropdown` 函数返回原生输入与按钮；搜索词在命中单元格里高亮。',
  code: filterPanelCode,
  render: renderFilterPanel,
};

export const filterCloseTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'custom-filter-close',
  title: '关闭筛选面板不提交',
  description: '暂存值只在 `confirm()` 后应用；页面统计 `change` 次数与当前筛选值。',
  code: filterCloseCode,
  render: renderFilterClose,
};

export const filterSearchTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'filter-search',
  title: '筛选搜索',
  description: '`filterSearch` 给筛选项加搜索框，`filterMode: tree` 用树形菜单。',
  code: filterSearchCode,
  render: renderFilterSearch,
};

export const filterTreeTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'filter-in-tree',
  title: '树形筛选',
  description: '`filterMode` 切换 menu/tree；树节点用 children 组织。',
  code: filterTreeCode,
  render: renderFilterTree,
};

export const headTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'head',
  title: '筛选和排序',
  description: '列筛选、默认降序、单列排序方向与 `showSorterTooltip` 组合。',
  code: headCode,
  render: renderHead,
};

export const multipleSorterTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'multiple-sorter',
  title: '多列排序',
  description: '`sorter.multiple` 给多列排序编号，页面显示当前优先级。',
  code: multipleSorterCode,
  render: renderMultipleSorter,
};

export const orderColumnTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'order-column',
  title: '自定义列顺序',
  description: '`EXPAND_COLUMN` / `SELECTION_COLUMN` 常量决定展开列与选择列的位置。',
  code: orderColumnCode,
  render: renderOrderColumn,
};
