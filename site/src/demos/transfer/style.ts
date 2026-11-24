import type {DemoDefinition} from '../../docs/demo/types';
import {create, slot} from '../../dom';
import {records, stack, targetKeys, transfer} from './shared';
import './transfer-demo.css';

const statusCode = `const empty = create('antdwc-transfer', element => {
  element.dataSource = []
  element.status = 'error'
})
const search = create('antdwc-transfer', element => {
  element.dataSource = []
  element.status = 'warning'
  element.showSearch = true
})

const body = create('antdwc-flex', element => { element.vertical = true })
body.append(empty, search)
return body`;

function renderStatus(): HTMLElement {
  const empty = transfer((element) => {
    element.dataSource = [];
    element.status = 'error';
  });
  const search = transfer((element) => {
    element.dataSource = [];
    element.status = 'warning';
    element.showSearch = true;
  });
  const body = create('antdwc-flex', (element) => {
    element.vertical = true;
  });
  body.append(empty, search);
  return body;
}

export const statusTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'status',
  title: '状态',
  description: '空数据源加 `status="error"` / `"warning"`，边框与空状态跟着语义状态着色；第二个同时打开搜索框。',
  code: statusCode,
  render: renderStatus,
};

const styleClassCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
}))

const classes = {
  section: 'transfer-demo-section',
  header: 'transfer-demo-header',
  actions: 'transfer-demo-actions',
}

const first = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index > 10).map(item => item.key)
  element.status = 'error'
  element.classes = classes
  element.render = item => item.title
  element.styles = {
    section: {backgroundColor: 'rgba(250, 250, 250, 0.5)'},
    header: {fontWeight: 'bold'},
  }
})

const second = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index > 10).map(item => item.key)
  element.status = 'warning'
  element.classes = classes
  element.render = item => item.title
  element.styles = info => info.props.status === 'warning'
    ? {
        section: {backgroundColor: 'rgba(246, 255, 237, 0.6)', borderColor: '#b7eb8f'},
        header: {color: '#8DBCC7', fontWeight: 'normal'},
      }
    : {}
})

const body = create('div', element => {
  element.className = 'transfer-demo-stack'
})
body.append(first, second)
return body`;

function renderStyleClass(): HTMLElement {
  const dataSource = records(20);
  const classes = {
    section: 'transfer-demo-section',
    header: 'transfer-demo-header',
    actions: 'transfer-demo-actions',
  };
  const first = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index > 10);
    element.status = 'error';
    element.classes = classes;
    element.render = (item: {title: string}) => item.title;
    element.styles = {
      section: {backgroundColor: 'rgba(250, 250, 250, 0.5)'},
      header: {fontWeight: 'bold'},
    };
  });
  const second = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index > 10);
    element.status = 'warning';
    element.classes = classes;
    element.render = (item: {title: string}) => item.title;
    element.styles = (info: {props: {status?: string}}) =>
      info.props.status === 'warning'
        ? {
            section: {backgroundColor: 'rgba(246, 255, 237, 0.6)', borderColor: '#b7eb8f'},
            header: {color: '#8DBCC7', fontWeight: 'normal'},
          }
        : {};
  });
  const body = stack();
  body.append(first, second);
  return body;
}

export const styleClassTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'style-class',
  title: '语义化样式',
  description: '`classes` 给 section / header / actions 加类名，`styles` 支持对象和按 `status` 计算的函数；类名在 shadow 内，视觉走 styles。',
  code: styleClassCode,
  render: renderStyleClass,
};

const selectAllCode = `const dataSource = Array.from({length: 10}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index % 3 > 1).map(item => item.key)
  element.render = item => item.title
  element.selectAllLabels = [
    'Select All',
    info => \`\${info.selectedCount}/\${info.totalCount}\`,
  ]
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer)
return body`;

function renderSelectAllLabels(): HTMLElement {
  const dataSource = records(10);
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index % 3 > 1);
    element.render = (item: {title: string}) => item.title;
    element.selectAllLabels = [
      'Select All',
      (info: {selectedCount: number; totalCount: number}) =>
        `${info.selectedCount}/${info.totalCount}`,
    ];
  });
  const body = stack();
  body.append(host);
  return body;
}

export const selectAllLabelsTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'custom-select-all-labels',
  title: '自定义全选文案',
  description: '`selectAllLabels` 的第二项可以是函数，用 `selectedCount / totalCount` 实时生成右侧面板的全选文案。',
  code: selectAllCode,
  render: renderSelectAllLabels,
};

const semanticCode = `const allClasses = [
  'root', 'section', 'header', 'title', 'body', 'list', 'item', 'itemIcon',
  'itemContent', 'footer', 'actions',
].reduce((classes, name) => {
  classes[name] = \`transfer-semantic-\${name}\`
  return classes
}, {})

const transfer = create('antdwc-transfer', element => {
  element.showSearch = true
  element.titles = ['Source', 'Target']
  element.dataSource = Array.from({length: 20}, (_, index) => ({
    key: String(index),
    title: \`content \${index + 1}\`,
  }))
  element.targetKeys = ['3', '9']
  element.selectedKeys = []
  element.render = item => item.title
  element.classes = allClasses
  element.styles = {section: {height: '250px', width: '200px'}}
})
transfer.append(slot('footer', create('div', element => {
  element.className = 'transfer-semantic-footer-content'
  element.textContent = 'Custom Footer'
})))

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer)
return body`;

function renderSemantic(): HTMLElement {
  const allClasses: Record<string, string> = {};
  for (const name of [
    'root',
    'section',
    'header',
    'title',
    'body',
    'list',
    'item',
    'itemIcon',
    'itemContent',
    'footer',
    'actions',
    'source',
    'target',
  ]) {
    allClasses[name] = `transfer-semantic-${name}`;
  }
  const host = transfer((element) => {
    element.showSearch = true;
    element.titles = ['Source', 'Target'];
    element.dataSource = records(20).map((item) => ({key: item.key, title: item.title}));
    element.targetKeys = ['3', '9'];
    element.selectedKeys = [];
    element.render = (item: {title: string}) => item.title;
    element.classes = allClasses;
    element.styles = {section: {height: '250px', width: '200px'}};
  });
  const footer = create('div', (element) => {
    element.className = 'transfer-semantic-footer-content';
    element.textContent = 'Custom Footer';
  });
  host.append(slot('footer', footer));
  const body = stack();
  body.append(host);
  return body;
}

export const semanticTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: '_semantic',
  title: '语义化结构',
  description: '给 root / section / header / title / body / list / item / itemContent / footer / actions 全部语义槽加类名，并用 `styles.section` 固定宽高。',
  code: semanticCode,
  render: renderSemantic,
};

export const styleTransferDemos = [
  statusTransferDemo,
  styleClassTransferDemo,
  selectAllLabelsTransferDemo,
  semanticTransferDemo,
];
