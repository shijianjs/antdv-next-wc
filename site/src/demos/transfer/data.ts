import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {records, stateLine, stack, targetKeys, transfer} from './shared';
import './transfer-demo.css';

const largeDataCode = `const dataSource = Array.from({length: 2000}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index % 2 === 0).map(item => item.key)
  element.pagination = true
  element.oneWay = false
  element.render = item => item.title
})

const toggle = create('antdwc-switch', element => {
  element.checked = false
  element.checkedChildren = 'one way'
  element.unCheckedChildren = 'one way'
})
toggle.addEventListener('antdwc-update-checked', event => {
  const checked = Boolean(event.detail)
  toggle.checked = checked
  transfer.oneWay = checked
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, toggle)
return body`;

function renderLargeData(): HTMLElement {
  const dataSource = records(2000);
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index % 2 === 0);
    element.pagination = true;
    element.oneWay = false;
    element.render = (item: {title: string}) => item.title;
  });
  const toggle = create('antdwc-switch', (element) => {
    element.checked = false;
    element.checkedChildren = 'one way';
    element.unCheckedChildren = 'one way';
  });
  toggle.addEventListener('antdwc-update-checked', (event) => {
    const checked = Boolean((event as CustomEvent).detail);
    toggle.checked = checked;
    host.oneWay = checked;
  });
  const body = stack();
  body.append(host, toggle);
  return body;
}

export const largeDataTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'large-data',
  title: '分页',
  description: '2000 条数据用 `pagination` 分页；`oneWay` 可在单向/双向之间切换，switch 必须写回 checked。',
  code: largeDataCode,
  render: renderLargeData,
};

const tableTransferCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
  tag: ['cat', 'dog', 'bird'][index % 3],
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = []
  element.showSearch = true
  element.showSelectAll = false
  element.styles = {section: {width: '360px', minHeight: '480px'}}
  element.filterOption = (input, item) => !input.trim() || item.title.toLowerCase().includes(input.trim().toLowerCase())
  // scoped Table 列表在 WC 下不可用，用字符串 render 把 tag 拼到标题前
  element.render = item => \`[\${item.tag}] \${item.title}\`
})
const output = create('p', element => {
  element.className = 'transfer-demo-state'
  element.textContent = '等待操作'
})
transfer.addEventListener('antdwc-change', event => {
  transfer.targetKeys = event.detail[0]
  output.textContent = \`targetKeys: \${event.detail[0].length}\`
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, output)
return body`;

function renderTableTransfer(): HTMLElement {
  const dataSource = records(20, {tags: ['cat', 'dog', 'bird']});
  const output = stateLine();
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = [];
    element.showSearch = true;
    element.showSelectAll = false;
    element.styles = {section: {width: '360px', minHeight: '480px'}};
    element.filterOption = (input: string, item: {title: string}) =>
      !input.trim() || item.title.toLowerCase().includes(input.trim().toLowerCase());
    element.render = (item: {tag?: string; title: string}) => `[${item.tag}] ${item.title}`;
  });
  host.addEventListener('antdwc-change', (event) => {
    const keys = (event as CustomEvent).detail[0] as string[];
    host.targetKeys = keys;
    output.textContent = `targetKeys: ${keys.length}`;
  });
  const body = stack();
  body.append(host, output);
  return body;
}

export const tableTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'table-transfer',
  title: '表格穿梭框',
  description: '用 `filterOption` 搜索并按 tag 拼出表格式标题；上游 scoped Table 列表在 WC 下以默认列表等价表达。',
  code: tableTransferCode,
  render: renderTableTransfer,
};

const treeTransferCode = `const treeData = [
  {key: '0-0', title: '0-0'},
  {key: '0-1', title: '0-1', children: [
    {key: '0-1-0', title: '0-1-0'},
    {key: '0-1-1', title: '0-1-1'},
  ]},
  {key: '0-2', title: '0-2'},
]

const flat = []
const walk = (nodes, depth) => {
  for (const node of nodes) {
    flat.push({key: node.key, title: node.title, depth})
    if (node.children) walk(node.children, depth + 1)
  }
}
walk(treeData, 0)

const transfer = create('antdwc-transfer', element => {
  element.dataSource = flat
  element.targetKeys = []
  element.showSelectAll = false
  element.render = item => \`\${'· '.repeat(item.depth)}\${item.title}\`
})
const output = create('p', element => {
  element.className = 'transfer-demo-state'
  element.textContent = '等待操作'
})
transfer.addEventListener('antdwc-change', event => {
  transfer.targetKeys = event.detail[0]
  output.textContent = \`targetKeys: \${event.detail[0].length}\`
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, output)
return body`;

function renderTreeTransfer(): HTMLElement {
  interface TreeNode {
    key: string;
    title: string;
    children?: TreeNode[];
  }
  const treeData: TreeNode[] = [
    {key: '0-0', title: '0-0'},
    {
      key: '0-1',
      title: '0-1',
      children: [
        {key: '0-1-0', title: '0-1-0'},
        {key: '0-1-1', title: '0-1-1'},
      ],
    },
    {key: '0-2', title: '0-2'},
    {key: '0-3', title: '0-3'},
    {key: '0-4', title: '0-4'},
  ];
  const flat: Array<{key: string; title: string; depth: number}> = [];
  const walk = (nodes: TreeNode[], depth: number): void => {
    for (const node of nodes) {
      flat.push({key: node.key, title: node.title, depth});
      if (node.children) walk(node.children, depth + 1);
    }
  };
  walk(treeData, 0);
  const output = stateLine();
  const host = transfer((element) => {
    element.dataSource = flat;
    element.targetKeys = [];
    element.showSelectAll = false;
    element.render = (item: {depth: number; title: string}) => `${'· '.repeat(item.depth)}${item.title}`;
  });
  host.addEventListener('antdwc-change', (event) => {
    const keys = (event as CustomEvent).detail[0] as string[];
    host.targetKeys = keys;
    output.textContent = `targetKeys: ${keys.length}`;
  });
  const body = stack();
  body.append(host, output);
  return body;
}

export const treeTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'tree-transfer',
  title: '树形穿梭框',
  description: '把树拍平成带 `depth` 的数据源，用字符串 render 缩进显示层级；上游 scoped Tree 列表在 WC 下等价为拍平列表。',
  code: treeTransferCode,
  render: renderTreeTransfer,
};

export const dataTransferDemos = [largeDataTransferDemo, tableTransferDemo, treeTransferDemo];
