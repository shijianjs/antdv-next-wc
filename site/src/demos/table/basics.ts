import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {
  actionCell,
  changeHandler,
  cloneColumns,
  linkCell,
  manyPeople,
  output,
  people,
  personColumns,
  stack,
  summaryFooter,
  table,
  tableSlot,
  tagsCell,
  toolbar,
  type TableColumn,
} from './shared';
import './table-demo.css';

const basicCode = `const table = create('antdwc-table')
table.columns = [
  { title: 'Name', dataIndex: 'name', render: text => h('a', text) },
  { title: 'Age', dataIndex: 'age' },
  { title: 'Address', dataIndex: 'address' },
  { title: 'Tags', dataIndex: 'tags', render: (_, record) => tags(record.tags) },
  { title: 'Action', key: 'action', render: (_, record) => actions(record.name) },
]
table.dataSource = data`;

function renderBasic(): HTMLElement {
  const host = table((element) => {
    const columns: TableColumn[] = [
      {...personColumns[0]!, render: text => linkCell(String(text))} as TableColumn,
      personColumns[1]!,
      personColumns[2]!,
      {
        title: 'Tags',
        dataIndex: 'tags',
        key: 'tags',
        render: (_text, record) => tagsCell(record.tags),
      },
      {
        title: 'Action',
        key: 'action',
        render: (_text, record) => actionCell(String(record.name)),
      },
    ];
    element.columns = columns;
    element.dataSource = [
      {...people[0]!, tags: ['nice', 'developer']},
      {...people[1]!, tags: ['loser']},
      {...people[2]!, tags: ['cool', 'teacher']},
    ];
  });
  const body = stack();
  body.append(host);
  return body;
}

const borderedCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = data
  element.bordered = true
})
table.append(slot('title', 'Header'), slot('footer', 'Footer'))`;

function renderBordered(): HTMLElement {
  const host = table((element) => {
    element.columns = cloneColumns(personColumns);
    element.dataSource = people;
    element.bordered = true;
    element.append(tableSlot('title', 'Header'), tableSlot('footer', 'Footer'));
  });
  const body = stack();
  body.append(host);
  return body;
}

const ajaxCode = `const table = create('antdwc-table')
const state = { current: 1, pageSize: 5, total: 0 }
let loading = false
function fetchData() {
  table.loading = true
  table.dataSource = []
  setTimeout(() => {
    table.dataSource = makeData(state.current, state.pageSize)
    state.total = 46
    table.pagination = {...state, showSizeChanger: true}
    table.loading = false
  }, 500)
}
table.addEventListener('antdwc-change', event => {
  const [pager] = event.detail
  state.current = pager.current
  state.pageSize = pager.pageSize
  fetchData()
})`;

function renderAjax(): HTMLElement {
  const status = output('loading page 1');
  const state = {current: 1, pageSize: 5};
  const host = table((element) => {
    element.columns = cloneColumns(personColumns);
    element.dataSource = [];
    element.loading = true;
    element.pagination = {current: 1, pageSize: 5, total: 0, showSizeChanger: true};
    const fetchData = () => {
      element.loading = true;
      element.dataSource = [];
      status.textContent = `loading page ${state.current}`;
      setTimeout(() => {
        element.dataSource = Array.from({length: state.pageSize}, (_, index) => {
          const id = (state.current - 1) * state.pageSize + index + 1;
          return {
            key: String(id),
            name: `Edward ${id}`,
            age: 20 + (id % 10),
            address: `London, Park Lane no. ${id}`,
          };
        });
        element.pagination = {...state, total: 46, showSizeChanger: true};
        element.loading = false;
        status.textContent = `loaded page ${state.current} · ${state.pageSize} rows · total 46`;
      }, 500);
    };
    element.addEventListener(
      'antdwc-change',
      changeHandler((pager) => {
        state.current = pager.current;
        state.pageSize = pager.pageSize;
        fetchData();
      }),
    );
    fetchData();
  });
  const body = stack();
  body.append(host, status);
  return body;
}

const paginationCode = `const table = create('antdwc-table')
const top = create('antdwc-radio-group', element => {
  element.options = topOptions
  element.value = 'topStart'
})
top.addEventListener('antdwc-change', event => {
  table.pagination = { placement: [event.detail.target.value, bottom.value] }
})
table.pagination = { placement: ['topStart', 'bottomEnd'] }`;

function renderPagination(): HTMLElement {
  const topOptions = [
    {label: 'topStart', value: 'topStart'},
    {label: 'topCenter', value: 'topCenter'},
    {label: 'topEnd', value: 'topEnd'},
    {label: 'none', value: 'none'},
  ];
  const bottomOptions = [
    {label: 'bottomStart', value: 'bottomStart'},
    {label: 'bottomCenter', value: 'bottomCenter'},
    {label: 'bottomEnd', value: 'bottomEnd'},
    {label: 'none', value: 'none'},
  ];
  const top = create('antdwc-radio-group', (element) => {
    element.options = topOptions;
    element.value = 'topStart';
  });
  const bottom = create('antdwc-radio-group', (element) => {
    element.options = bottomOptions;
    element.value = 'bottomEnd';
  });
  const host = table((element) => {
    element.columns = [
      {...personColumns[0]!, render: text => linkCell(String(text))} as TableColumn,
      personColumns[1]!,
      personColumns[2]!,
      {
        title: 'Tags',
        dataIndex: 'tags',
        key: 'tags',
        render: (_text, record) => tagsCell(record.tags),
      },
      {
        title: 'Action',
        key: 'action',
        render: (_text, record) => actionCell(String(record.name)),
      },
    ];
    element.dataSource = [
      {...people[0]!, tags: ['nice', 'developer']},
      {...people[1]!, tags: ['loser']},
      {...people[2]!, tags: ['cool', 'teacher']},
    ];
    element.pagination = {placement: ['topStart', 'bottomEnd']};
    const update = () => {
      element.pagination = {placement: [top.value, bottom.value]};
    };
    top.addEventListener('antdwc-change', (event) => {
      top.value = (event as CustomEvent).detail.target.value;
      update();
    });
    bottom.addEventListener('antdwc-change', (event) => {
      bottom.value = (event as CustomEvent).detail.target.value;
      update();
    });
  });
  const body = stack();
  body.append(top, bottom, host);
  return body;
}

const sizeCode = `create('antdwc-divider', element => element.textContent = 'Medium size table')
const medium = create('antdwc-table', element => {
  element.size = 'medium'
  element.columns = columns
  element.dataSource = data
})`;

function renderSize(): HTMLElement {
  const body = stack();
  for (const size of ['medium', 'small'] as const) {
    const divider = create('antdwc-divider', (element) => {
      element.textContent = size === 'medium' ? 'Medium size table' : 'Small size table';
    });
    const host = table((element) => {
      element.columns = cloneColumns(personColumns);
      element.dataSource = people;
      element.size = size;
    });
    body.append(divider, host);
  }
  return body;
}

const stickyCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.scrollX = 1500
  element.sticky = { offsetHeader: 64 }
})
let fixedTop = false
function summary() {
  return h('tr', { class: 'ant-table-summary-row' }, summaryCells)
}
table.summary = summary`;

function renderSticky(): HTMLElement {
  const columns: TableColumn[] = [
    {title: 'Full Name', width: 100, dataIndex: 'name', key: 'name', fixed: 'start'},
    {title: 'Age', width: 100, dataIndex: 'age', key: 'age', fixed: 'start'},
    ...Array.from({length: 8}, (_, index): TableColumn => ({
      title: `Column ${index + 1}`,
      dataIndex: 'address',
      key: String(index + 1),
      width: 150,
    })),
    {
      title: 'Action',
      key: 'operation',
      fixed: 'end',
      width: 100,
      render: () => linkCell('action'),
    },
  ];
  const fixed = create('antdwc-switch', (element) => {
    element.checked = false;
    element.checkedChildren = 'Fixed Top';
    element.unCheckedChildren = 'Fixed Bottom';
  });
  const state = output('summary fixed: bottom');
  const host = table((element) => {
    element.columns = columns;
    element.dataSource = Array.from({length: 100}, (_, index) => ({
      key: index,
      name: `Edward ${index}`,
      age: 32,
      address: `London Park no. ${index}`,
    }));
    element.scrollX = 1500;
    element.sticky = {offsetHeader: 64};
    const update = () => {
      const fixedDirection = fixed.checked ? 'top' : 'bottom';
      state.textContent = `summary fixed: ${fixedDirection}`;
      element.summary = () =>
        summaryFooter(
          [
            {
              cells: [{text: `Summary · fixed ${fixedDirection}`, colSpan: 11}],
            },
          ],
          fixedDirection === 'top',
        );
    };
    fixed.addEventListener('antdwc-update-checked', (event) => {
      fixed.checked = Boolean((event as CustomEvent).detail);
      update();
    });
    update();
  });
  const body = stack();
  body.append(toolbar(fixed, state), host);
  return body;
}

const fixedHeaderCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.pagination = { pageSize: 50 }
  element.scrollY = 275
})`;

function renderFixedHeader(): HTMLElement {
  const host = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', key: 'name', width: 150},
      {title: 'Age', dataIndex: 'age', key: 'age', width: 100},
      {title: 'Address', dataIndex: 'address', key: 'address'},
    ];
    element.dataSource = Array.from({length: 100}, (_, index) => ({
      key: index,
      name: `Edward King ${index}`,
      age: 32,
      address: `London, Park Lane no. ${index}`,
    }));
    element.pagination = {pageSize: 50};
    element.scrollY = 275;
  });
  const body = stack();
  body.append(host);
  return body;
}

const autoHeightCode = `const table = create('antdwc-table')
function measure() {
  const header = table.shadowRoot.querySelector('.ant-table-header')?.getBoundingClientRect().height ?? 0
  const pagination = table.shadowRoot.querySelector('.ant-pagination')?.getBoundingClientRect().height ?? 0
  const total = table.getBoundingClientRect().height
  table.scrollY = Math.max(0, Math.floor(total - header - pagination))
  table.styles = { section: { height: total - pagination + 'px' } }
}
new ResizeObserver(measure).observe(table)`;

function renderAutoHeight(): HTMLElement {
  const dataMore = manyPeople(30);
  const dataLess = manyPeople(2);
  const status = output('30 rows · auto height');
  const toggle = create('antdwc-switch', (element) => {
    element.checked = true;
    element.checkedChildren = 'More Data';
    element.unCheckedChildren = 'More Data';
  });
  const stage = create('div', (element) => {
    element.className = 'table-demo-auto-stage';
  });
  const host = table((element) => {
    element.columns = [
      {title: 'Name', dataIndex: 'name', width: '20%'},
      {title: 'Age', dataIndex: 'age', width: '20%'},
      {title: 'Address', dataIndex: 'address', width: '60%'},
    ];
    element.dataSource = dataMore;
  });
  stage.append(host);
  let observer: ResizeObserver | undefined;
  const measure = () => {
    requestAnimationFrame(() => {
      const header = host.shadowRoot?.querySelector('.ant-table-header')?.getBoundingClientRect().height ?? 0;
      const pagination = host.shadowRoot?.querySelector('.ant-pagination')?.getBoundingClientRect().height ?? 0;
      const total = host.clientHeight;
      host.scrollY = Math.max(0, Math.floor(total - header - pagination));
      setTimeout(measureStable, 60);
    });
  };
  const measureStable = () => {
    const header = host.shadowRoot?.querySelector('.ant-table-header')?.getBoundingClientRect().height ?? 0;
    const pagination = host.shadowRoot?.querySelector('.ant-pagination')?.getBoundingClientRect().height ?? 0;
    host.scrollY = Math.max(0, Math.floor(host.clientHeight - header - pagination));
  };
  toggle.addEventListener('antdwc-update-checked', (event) => {
    const checked = Boolean((event as CustomEvent).detail);
    toggle.checked = checked;
    host.dataSource = checked ? dataMore : dataLess;
    status.textContent = checked ? '30 rows · auto height' : '2 rows · auto height';
    requestAnimationFrame(measure);
  });
  host.addEventListener('antdwc-change', () => requestAnimationFrame(measure));
  requestAnimationFrame(() => {
    measure();
    observer = new ResizeObserver(measure);
    observer.observe(stage);
  });
  const body = stack();
  body.append(toggle, stage, status);
  return body;
}

function fixedColumns(withHeader = false): TableColumn[] {
  return [
    {title: 'Full Name', dataIndex: 'name', key: 'name', width: 100, fixed: 'start'},
    {title: 'Age', dataIndex: 'age', key: 'age', width: 100, fixed: 'start', sorter: true},
    ...Array.from({length: 20}, (_, index): TableColumn => ({
      title: `Column ${index + 1}`,
      dataIndex: 'address',
      key: String(index + 1),
      width: withHeader ? 150 : undefined,
    })),
    {
      title: 'Action',
      key: 'operation',
      fixed: 'end',
      width: 100,
      render: () => linkCell('action'),
    },
  ];
}

const fixedColumnsCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = rows
  element.pagination = false
  element.scrollX = 'max-content'
})`;

function renderFixedColumns(): HTMLElement {
  const host = table((element) => {
    element.columns = fixedColumns();
    element.dataSource = [
      {key: '1', name: 'Olivia', age: 32, address: 'New York Park'},
      {key: '2', name: 'Ethan', age: 40, address: 'London Park'},
    ];
    element.pagination = false;
    element.scrollX = 'max-content';
  });
  const body = stack();
  body.append(host);
  return body;
}

const fixedColumnsHeaderCode = `const table = create('antdwc-table', element => {
  element.columns = columns
  element.dataSource = Array.from({ length: 100 }, makeRow)
  element.scrollX = 'max-content'; element.scrollY = 275
})`;

function renderFixedColumnsHeader(): HTMLElement {
  const host = table((element) => {
    element.columns = fixedColumns(true);
    element.dataSource = Array.from({length: 100}, (_, index) => ({
      key: index,
      name: `Edward King ${index}`,
      age: 32,
      address: `London, Park Lane no. ${index}`,
    }));
    element.scrollX = 'max-content'; element.scrollY = 275;
  });
  const body = stack();
  body.append(host);
  return body;
}

const fixedGappedCode = `const table = create('antdwc-table', element => {
  element.bordered = true
  element.columns = columns.map((column, index) => ({
    ...column,
    fixed: index < 3 ? 'start' : index === columns.length - 1 ? 'end' : undefined,
  }))
  element.scrollX = 'max-content'
  element.pagination = false
})`;

function renderFixedGapped(): HTMLElement {
  const columns: TableColumn[] = [
    {title: 'Full Name', dataIndex: 'name', key: 'name', width: 100, fixed: 'start'},
    {title: 'Age', dataIndex: 'age', key: 'age', width: 100},
    {title: 'Column 1', dataIndex: 'address', key: '1', fixed: 'start'},
    ...Array.from({length: 17}, (_, index): TableColumn => ({
      title: `Column ${index + 2}`,
      dataIndex: 'address',
      key: String(index + 2),
    })),
    {
      title: 'Action 1',
      key: 'action1',
      fixed: 'end',
      width: 90,
      render: () => linkCell('action'),
    },
    {
      title: 'Action 2',
      key: 'action2',
      width: 90,
      render: () => linkCell('action'),
    },
    {
      title: 'Action 3',
      key: 'action3',
      fixed: 'end',
      width: 90,
      render: () => linkCell('action'),
    },
  ];
  const host = table((element) => {
    element.columns = columns;
    element.dataSource = [
      {key: '1', name: 'Olivia', age: 32, address: 'New York Park'},
      {key: '2', name: 'Ethan', age: 40, address: 'London Park'},
    ];
    element.bordered = true;
    element.scrollX = 'max-content';
    element.pagination = false;
  });
  const body = stack();
  body.append(host);
  return body;
}

const narrowCode = `const wrap = create('div', element => element.style.width = '300px')
const table = create('antdwc-table', element => {
  element.size = 'small'
  element.columns = columns
  element.dataSource = Array.from({ length: 200 }, makeRow)
  element.pagination = { defaultCurrent: 13 }
})
wrap.append(table)`;

function renderNarrow(): HTMLElement {
  const wrap = create('div', (element) => {
    element.className = 'table-demo-narrow';
  });
  const host = table((element) => {
    element.columns = cloneColumns(personColumns);
    element.dataSource = Array.from({length: 200}, (_, key) => ({
      key: String(key),
      name: 'Sample Name',
      age: 30 + (key % 5),
      address: `Sample Address ${key}`,
    }));
    element.size = 'small';
    element.pagination = {defaultCurrent: 13};
  });
  wrap.append(host);
  return wrap;
}

export const basicTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'basic',
  title: '基础表格',
  description: '简单表格；列定义用 `render` 返回链接、标签与操作，不需要 Vue 模板。',
  code: basicCode,
  render: renderBasic,
};

export const borderedTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'bordered',
  title: '带边框',
  description: '`bordered` 加边框，`title` / `footer` 命名 slot 提供页头和页脚。',
  code: borderedCode,
  render: renderBordered,
};

export const ajaxTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'ajax',
  title: 'AJAX 请求',
  description: '本地模拟请求：`antdwc-change` 取得分页参数，`loading` 与 `dataSource` 由页面维护。',
  code: ajaxCode,
  render: renderAjax,
};

export const paginationTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'pagination',
  title: '分页设置',
  description: '`pagination.placement` 同时控制顶部和底部分页位置。',
  code: paginationCode,
  render: renderPagination,
};

export const sizeTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'size',
  title: '尺寸',
  description: '`medium` 与 `small` 两种紧凑尺寸。',
  code: sizeCode,
  render: renderSize,
};

export const stickyTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'sticky',
  title: '固定头和滚动条',
  description: '`sticky.offsetHeader` 跟随页面固定表头；总结栏通过 `summary` 函数属性返回 tr，Table 负责包 tfoot。',
  code: stickyCode,
  render: renderSticky,
};

export const fixedHeaderTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'fixed-header',
  title: '固定表头',
  description: '`scroll.y` 限制表体高度并固定表头。',
  code: fixedHeaderCode,
  render: renderFixedHeader,
};

export const autoHeightTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'auto-height',
  title: '自适应高度',
  description: '容器固定高度；用 `ResizeObserver` 测表头与分页，再把 `scrollY` 写回，表体填满剩余高度。',
  code: autoHeightCode,
  render: renderAutoHeight,
};

export const fixedColumnsTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'fixed-columns',
  title: '固定列',
  description: '`fixed: start/end` 配合 `scroll.x` 固定首尾列。',
  code: fixedColumnsCode,
  render: renderFixedColumns,
};

export const fixedColumnsHeaderTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'fixed-columns-header',
  title: '固定列和表头',
  description: '固定列、固定表头与横向滚动同时生效。',
  code: fixedColumnsHeaderCode,
  render: renderFixedColumnsHeader,
};

export const fixedGappedTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'fixed-gapped-columns',
  title: '堆叠固定列',
  description: '首列、末列与中间相邻列混合固定，滚动时按顺序堆叠。',
  code: fixedGappedCode,
  render: renderFixedGapped,
};

export const narrowTableDemo: DemoDefinition = {
  component: 'table',
  slug: 'narrow',
  title: '紧凑型',
  description: '300px 容器内使用 `size=small` 与指定默认页。',
  code: narrowCode,
  render: renderNarrow,
};
