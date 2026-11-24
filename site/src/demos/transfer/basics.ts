import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {followChanges, records, stateLine, stack, targetKeys, transfer} from './shared';
import './transfer-demo.css';

const basicCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index > 10).map(item => item.key)
  element.selectedKeys = []
  element.titles = ['Source', 'Target']
  element.render = item => item.title
})

const output = create('p', element => {
  element.className = 'transfer-demo-state'
  element.textContent = '等待操作'
})
transfer.addEventListener('antdwc-change', event => {
  transfer.targetKeys = event.detail[0]
  output.textContent = \`change: \${event.detail[1]}\`
})
transfer.addEventListener('antdwc-selectChange', event => {
  const [source, target] = event.detail
  output.textContent = \`selectChange: \${source.length} + \${target.length}\`
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, output)
return body`;

function renderBasic(): HTMLElement {
  const dataSource = records(20);
  const output = stateLine();
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index > 10);
    element.selectedKeys = [];
    element.titles = ['Source', 'Target'];
    element.render = (item: {title: string}) => item.title;
  });
  followChanges(host, output);
  const body = stack();
  body.append(host, output);
  return body;
}

export const basicTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'basic',
  title: '基本用法',
  description: '`dataSource` + `targetKeys` 驱动两侧列表；`change` / `selectChange` 返回新键集，宿主写回 `targetKeys` 保持受控。',
  code: basicCode,
  render: renderBasic,
};

const oneWayCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
  disabled: index % 3 < 1,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index % 3 > 1).map(item => item.key)
  element.titles = ['Source', 'Target']
  element.oneWay = true
  element.render = item => item.title
})

const toggle = create('antdwc-switch', element => {
  element.checked = false
  element.checkedChildren = 'disabled'
  element.unCheckedChildren = 'disabled'
})
toggle.addEventListener('antdwc-update-checked', event => {
  toggle.checked = Boolean(event.detail)
  transfer.disabled = Boolean(event.detail)
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, toggle)
return body`;

function renderOneWay(): HTMLElement {
  const dataSource = records(20, {disabledEvery: 3});
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index % 3 > 1);
    element.titles = ['Source', 'Target'];
    element.oneWay = true;
    element.render = (item: {title: string}) => item.title;
  });
  const toggle = create('antdwc-switch', (element) => {
    element.checked = false;
    element.checkedChildren = 'disabled';
    element.unCheckedChildren = 'disabled';
  });
  toggle.addEventListener('antdwc-update-checked', (event) => {
    const checked = Boolean((event as CustomEvent).detail);
    toggle.checked = checked;
    host.disabled = checked;
  });
  const body = stack();
  body.append(host, toggle);
  return body;
}

export const oneWayTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'oneWay',
  title: '单向样式',
  description: '`oneWay` 只保留向右的搬移按钮；关闭 switch 后 `disabled` 会整体置灰，事件 detail 是布尔值。',
  code: oneWayCode,
  render: renderOneWay,
};

const searchCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
  chosen: index % 2 === 0,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter(item => item.chosen).map(item => item.key)
  element.showSearch = true
  element.filterOption = (inputValue, item) => item.description.includes(inputValue)
  element.render = item => item.title
})
const output = create('p', element => {
  element.className = 'transfer-demo-state'
  element.textContent = '输入关键词过滤 description'
})
transfer.addEventListener('antdwc-search', event => {
  output.textContent = \`search: \${event.detail[0]} / \${event.detail[1]}\`
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, output)
return body`;

function renderSearch(): HTMLElement {
  const dataSource = records(20).map((item, index) => ({...item, chosen: index % 2 === 0}));
  const output = stateLine();
  output.textContent = '输入关键词过滤 description';
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = dataSource.filter((item) => item.chosen).map((item) => item.key);
    element.showSearch = true;
    element.filterOption = (inputValue: string, item: {description: string}) =>
      item.description.includes(inputValue);
    element.render = (item: {title: string}) => item.title;
  });
  host.addEventListener('antdwc-search', (event) => {
    const detail = (event as CustomEvent).detail as [string, string];
    output.textContent = `search: ${detail[0]} / ${detail[1]}`;
  });
  const body = stack();
  body.append(host, output);
  return body;
}

export const searchTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'search',
  title: '带搜索框',
  description: '`showSearch` 打开两侧搜索框，`filterOption` 按 `description` 过滤；搜索事件 detail 是 `[direction, value]`。',
  code: searchCode,
  render: renderSearch,
};

const advancedCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index % 2 === 0).map(item => item.key)
  element.showSearch = true
  element.actions = ['to right', 'to left']
  element.styles = {section: {width: '250px', height: '300px'}}
  element.render = item => item.title + '-' + item.description
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer)
return body`;

function renderAdvanced(): HTMLElement {
  const dataSource = records(20);
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index % 2 === 0);
    element.showSearch = true;
    element.actions = ['to right', 'to left'];
    element.styles = {section: {width: '250px', height: '300px'}};
    element.render = (item: {title: string; description: string}) => `${item.title}-${item.description}`;
  });
  const body = stack();
  body.append(host);
  return body;
}

export const advancedTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'advanced',
  title: '高级用法',
  description: '自定义操作文案与面板尺寸；`styles.section` 的宽高写成带 px 的字符串。默认 footer 替代上游 scoped footer。',
  code: advancedCode,
  render: renderAdvanced,
};

const customItemCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`content\${index + 1}\`,
  description: \`description of content\${index + 1}\`,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = []
  element.styles = {section: {width: '300px', height: '300px'}}
  // WC 下 render 只能返回字符串，复杂 DOM 由默认列表排版承担
  element.render = item => \`\${item.title} - \${item.description}\`
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer)
return body`;

function renderCustomItem(): HTMLElement {
  const dataSource = records(20);
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = [];
    element.styles = {section: {width: '300px', height: '300px'}};
    element.render = (item: {title: string; description: string}) => `${item.title} - ${item.description}`;
  });
  const body = stack();
  body.append(host);
  return body;
}

export const customItemTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'custom-item',
  title: '自定义渲染',
  description: '`render` 返回字符串，把标题与描述拼在一行；WC 无法把 DOM 节点塞进 scoped render，复杂排版交给默认列表。',
  code: customItemCode,
  render: renderCustomItem,
};

const actionsCode = `const dataSource = Array.from({length: 20}, (_, index) => ({
  key: String(index),
  title: \`Content \${index + 1}\`,
  description: \`Description \${index + 1}\`,
}))

const transfer = create('antdwc-transfer', element => {
  element.dataSource = dataSource
  element.targetKeys = dataSource.filter((_, index) => index > 10).map(item => item.key)
  element.actions = ['Move To Right', 'Move To Left']
  element.render = item => item.title
})
const output = create('p', element => {
  element.className = 'transfer-demo-state'
  element.textContent = '等待操作'
})
transfer.addEventListener('antdwc-change', event => {
  transfer.targetKeys = event.detail[0]
  output.textContent = \`moveKeys: \${event.detail[2].length}\`
})

const body = create('div', element => element.className = 'transfer-demo-stack')
body.append(transfer, output)
return body`;

function renderActions(): HTMLElement {
  const dataSource = records(20, {prefix: 'Content'});
  const output = stateLine();
  const host = transfer((element) => {
    element.dataSource = dataSource;
    element.targetKeys = targetKeys(dataSource, (index) => index > 10);
    element.actions = ['Move To Right', 'Move To Left'];
    element.render = (item: {title: string}) => item.title;
  });
  host.addEventListener('antdwc-change', (event) => {
    const [keys, , moveKeys] = (event as CustomEvent).detail as [string[], string, string[]];
    host.targetKeys = keys;
    output.textContent = `moveKeys: ${moveKeys.length}`;
  });
  const body = stack();
  body.append(host, output);
  return body;
}

export const actionsTransferDemo: DemoDefinition = {
  component: 'transfer',
  slug: 'actions',
  title: '自定义操作',
  description: '`actions` 用字符串数组生成按钮并沿用内置禁用逻辑；上游的 VueNode 加载按钮在 WC 下改为文本按钮。',
  code: actionsCode,
  render: renderActions,
};

export const basicTransferDemos = [
  basicTransferDemo,
  oneWayTransferDemo,
  searchTransferDemo,
  advancedTransferDemo,
  customItemTransferDemo,
  actionsTransferDemo,
];
