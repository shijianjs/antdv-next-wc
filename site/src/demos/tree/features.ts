import {h} from 'vue'
import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {controls, glyph, labelled, stateLine, toggle, tree, type TreeNode} from './shared'
import './tree-demo.css'

const searchCode = `function generate(level = 1, prefix = '0') {
  const list = []
  for (let index = 0; index < 3; index += 1) {
    const key = prefix + '-' + index
    const node = { title: key, key }
    if (level > 0) node.children = generate(level - 1, key)
    list.push(node)
  }
  return list
}

const base = generate()
const dataList = []
const walk = data => data.forEach(node => {
  dataList.push(node)
  if (node.children) walk(node.children)
})
walk(base)

function parentKey(key, nodes) {
  for (const node of nodes) {
    if (node.children?.some(child => child.key === key)) return node.key
    const found = parentKey(key, node.children ?? [])
    if (found) return found
  }
}

function decorate(value) {
  return base.map(function loop(node) {
    const title = String(node.title)
    const index = value ? title.indexOf(value) : -1
    return {
      ...node,
      title: index < 0 ? title : title.slice(0, index) + '[' + value + ']' + title.slice(index + value.length),
      children: node.children ? node.children.map(loop) : undefined,
    }
  })
}

const input = create('antdwc-input-search', element => {
  element.placeholder = 'Search'
  element.allowClear = true
})

const state = create('div', element => {
  element.className = 'tree-demo-state'
  element.textContent = 'expanded: -'
})

const tree = create('antdwc-tree', element => {
  element.treeData = decorate('')
})

input.addEventListener('antdwc-change', event => {
  const value = typeof event.detail === 'string' ? event.detail : event.detail?.target?.value ?? ''
  const expanded = value ? dataList
    .filter(node => String(node.title).includes(value))
    .map(node => parentKey(node.key, base))
    .filter((key, index, all) => key && all.indexOf(key) === index) : []
  tree.treeData = decorate(value)
  tree.expandedKeys = expanded
  tree.autoExpandParent = true
  state.textContent = 'expanded: ' + (expanded.join(', ') || '-')
})

return create('div', element => {
  element.className = 'tree-demo-search'
  element.append(input, state, tree)
})`

function flatten(data: TreeNode[]): TreeNode[] {
  const list: TreeNode[] = []
  for (const node of data) {
    list.push(node)
    if (node.children) list.push(...flatten(node.children))
  }
  return list
}

function parentKey(key: string, data: TreeNode[]): string | undefined {
  for (const node of data) {
    if (node.children?.some(child => child.key === key)) return node.key
    const found = node.children ? parentKey(key, node.children) : undefined
    if (found) return found
  }
  return undefined
}

function decorate(data: TreeNode[], value: string): TreeNode[] {
  return data.map((node) => {
    const title = String(node.title)
    const index = value ? title.indexOf(value) : -1
    return {
      ...node,
      title: index < 0
        ? title
        : h('span', {}, [title.slice(0, index), h('span', {style: {color: '#f50'}}, value), title.slice(index + value.length)]),
      children: node.children ? decorate(node.children, value) : undefined,
    }
  })
}

function renderSearch(): HTMLElement {
  const base = generateDemoTree()
  const dataList = flatten(base)
  const state = stateLine('expanded: -')
  const input = create('antdwc-input-search', (element) => {
    element.placeholder = 'Search'
    element.allowClear = true
    element.style.width = '100%'
  })
  const element = tree((host) => {
    host.treeData = base
  })
  input.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail
    const value = typeof detail === 'string' ? detail : detail?.target?.value ?? ''
    const expanded = value ? dataList
      .filter(node => String(node.title).includes(value))
      .map(node => parentKey(node.key, base))
      .filter((key, index, all): key is string => Boolean(key) && all.indexOf(key) === index)
      : []
    hostSetTreeData(element, decorate(base, value))
    element.expandedKeys = expanded
    element.autoExpandParent = true
    state.textContent = `expanded: ${expanded.join(', ') || '-'}`
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-search'
  frame.append(input, state, element)
  return frame
}

function hostSetTreeData(element: HTMLElementTagNameMap['antdwc-tree'], data: TreeNode[]): void {
  element.treeData = data as never
}

export const searchTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'search',
  title: '可搜索',
  description: '输入关键词后把命中节点的父链写入 `expandedKeys`，命中的片段用橙色 VNode 标出；`autoExpandParent` 保持开启。',
  code: searchCode,
  render: renderSearch,
}

function generateDemoTree(level = 1, prefix = '0'): TreeNode[] {
  const list: TreeNode[] = []
  for (let index = 0; index < 3; index += 1) {
    const key = `${prefix}-${index}`
    const node: TreeNode = {title: key, key}
    if (level > 0) node.children = generateDemoTree(level - 1, key)
    list.push(node)
  }
  return list
}

const lineCode = `const treeData = [{
  title: 'parent 1',
  key: '0-0',
  icon: '☺',
  children: [
    { title: 'parent 1-0', key: '0-0-0', icon: '☺', children: [
      { title: 'leaf', key: '0-0-0-0', icon: '☺' },
      { title: 'multiple line title', key: '0-0-0-1', icon: '☺' },
      { title: 'leaf', key: '0-0-0-2', icon: '☺' },
    ] },
    { title: 'parent 1-1', key: '0-0-1', icon: '☺', children: [
      { title: 'leaf', key: '0-0-1-0', icon: '☺' },
    ] },
  ],
}]

const tree = create('antdwc-tree', element => {
  element.treeData = treeData
  element.showLine = { showLeafIcon: true }
  element.expandedKeys = ['0-0-0']
})

const lineSwitch = create('antdwc-switch', element => { element.checked = true })
lineSwitch.addEventListener('antdwc-change', event => {
  const checked = Array.isArray(event.detail) ? event.detail[0] : event.detail
  tree.showLine = checked ? { showLeafIcon: true } : false
})

const iconSwitch = create('antdwc-switch', element => { element.checked = false })
iconSwitch.addEventListener('antdwc-change', event => {
  const checked = Array.isArray(event.detail) ? event.detail[0] : event.detail
  tree.showIcon = checked
})

const leafSelect = create('antdwc-select', element => {
  element.value = 'true'
  element.options = [
    { label: 'True', value: 'true' },
    { label: 'False', value: 'false' },
    { label: 'Custom icon', value: 'custom' },
  ]
})
leafSelect.addEventListener('antdwc-change', event => {
  const detail = event.detail
  const value = Array.isArray(detail) ? detail[0] : typeof detail === 'string' ? detail : detail?.target?.value
  tree.showLine = { showLeafIcon: value === 'false' ? false : true }
})

return create('div', element => {
  element.className = 'tree-demo-stack'
  element.append(
    create('div', row => {
      row.className = 'tree-demo-controls'
      row.append(lineSwitch, iconSwitch, leafSelect)
    }),
    tree,
  )
})`

function renderLine(): HTMLElement {
  const treeData: TreeNode[] = [{
    title: 'parent 1',
    key: '0-0',
    icon: glyph('☺'),
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        icon: glyph('☺'),
        children: [
          {title: 'leaf', key: '0-0-0-0', icon: glyph('☺')},
          {title: h('div', {}, [h('div', {}, 'multiple line title'), h('div', {}, 'multiple line title')]), key: '0-0-0-1', icon: glyph('☺')},
          {title: 'leaf', key: '0-0-0-2', icon: glyph('☺')},
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        icon: glyph('☺'),
        children: [{title: 'leaf', key: '0-0-1-0', icon: glyph('☺')}],
      },
    ],
  }]
  const element = tree((host) => {
    host.treeData = treeData
    host.showLine = {showLeafIcon: true}
    host.expandedKeys = ['0-0-0']
  })
  const lineSwitch = toggle(true, 'showLine')
  lineSwitch.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail
    const checked = Array.isArray(detail) ? detail[0] : detail
    element.showLine = checked ? {showLeafIcon: true} : false
  })
  const iconSwitch = toggle(false, 'showIcon')
  iconSwitch.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail
    element.showIcon = Boolean(Array.isArray(detail) ? detail[0] : detail)
  })
  const leafSelect = create('antdwc-select', (select) => {
    select.value = 'true'
    select.options = [
      {label: 'True', value: 'true'},
      {label: 'False', value: 'false'},
      {label: 'Custom icon', value: 'custom'},
    ]
  })
  leafSelect.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail
    const value = Array.isArray(detail) ? detail[0] : typeof detail === 'string' ? detail : detail?.target?.value
    leafSelect.value = value
    element.showLine = {showLeafIcon: value === 'false' ? false : value === 'custom' ? glyph('✓', '#52c41a') : true}
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-stack'
  frame.append(
    controls(labelled('showLine', lineSwitch), labelled('showIcon', iconSwitch), labelled('showLeafIcon', leafSelect)),
    element,
    stateLine('showLine: true · showIcon: false · showLeafIcon: true'),
  )
  return frame
}

export const lineTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'line',
  title: '连接线',
  description: '`showLine` 传入 `{showLeafIcon}`；三个控件分别切换连线、节点图标和叶子图标，叶子图标可以是 VNode。',
  code: lineCode,
  render: renderLine,
}

const customizedCode = `const treeData = [{
  title: 'parent 1',
  key: '0-0',
  icon: '☺',
  children: [
    { title: 'leaf', key: '0-0-0', icon: '☺' },
    { title: 'leaf', key: '0-0-1', icon: ({ selected }) => selected ? '☹' : '☺' },
  ],
}]

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = treeData
    tree.showIcon = true
    tree.defaultExpandAll = true
    tree.selectedKeys = ['0-0-0']
    tree.switcherIcon = '⌄'
  }))
})`

function renderCustomized(): HTMLElement {
  const treeData: TreeNode[] = [{
    title: 'parent 1',
    key: '0-0',
    icon: glyph('☺'),
    children: [
      {title: 'leaf', key: '0-0-0', icon: glyph('☺')},
      {
        title: 'leaf',
        key: '0-0-1',
        icon: ({selected}: {selected: boolean}) => selected ? glyph('☹', '#eb2f96') : glyph('☹', '#8c8c8c'),
      },
    ],
  }]
  const element = tree((host) => {
    host.treeData = treeData
    host.showIcon = true
    host.defaultExpandAll = true
    host.selectedKeys = ['0-0-0']
    host.switcherIcon = glyph('⌄')
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const customizedIconTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'customized-icon',
  title: '自定义图标',
  description: '节点 `icon` 可以是 VNode，也可以是接收 `{selected}` 的函数；`switcherIcon` 用属性传入，不占用 slot。',
  code: customizedCode,
  render: renderCustomized,
}

const switcherCode = `const treeData = [{
  title: 'parent 1',
  key: '0-0',
  children: [
    { title: 'parent 1-0', key: '0-0-0', children: [
      { title: 'leaf', key: '0-0-0-0' },
      { title: 'leaf', key: '0-0-0-1' },
    ] },
    { title: 'parent 1-1', key: '0-0-1', children: [
      { title: 'leaf', key: '0-0-1-0' },
    ] },
  ],
}]

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = treeData
    tree.showLine = true
    tree.expandedKeys = ['0-0-0']
    tree.switcherIcon = '⌄'
  }))
})`

function renderSwitcher(): HTMLElement {
  const treeData: TreeNode[] = [{
    title: 'parent 1',
    key: '0-0',
    children: [
      {title: 'parent 1-0', key: '0-0-0', children: [
        {title: 'leaf', key: '0-0-0-0'},
        {title: 'leaf', key: '0-0-0-1'},
        {title: 'leaf', key: '0-0-0-2'},
      ]},
      {title: 'parent 1-1', key: '0-0-1', children: [{title: 'leaf', key: '0-0-1-0'}]},
    ],
  }]
  const element = tree((host) => {
    host.treeData = treeData
    host.showLine = true
    host.expandedKeys = ['0-0-0']
    host.switcherIcon = glyph('⌄', '#1677ff')
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const switcherIconTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'switcher-icon',
  title: '自定义展开/折叠图标',
  description: '`showLine` 打开连线，`switcherIcon` 属性替换默认箭头；属性值是 VNode，因此不需要 light-DOM 插槽。',
  code: switcherCode,
  render: renderSwitcher,
}

const directoryCode = `const treeData = [{
  title: 'parent 0',
  key: '0-0',
  children: [
    { title: 'leaf 0-0', key: '0-0-0', isLeaf: true },
    { title: 'leaf 0-1', key: '0-0-1', isLeaf: true },
  ],
}, {
  title: 'parent 1',
  key: '0-1',
  children: [
    { title: 'leaf 1-0', key: '0-1-0', isLeaf: true },
    { title: 'leaf 1-1', key: '0-1-1', isLeaf: true },
  ],
}]

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = treeData
    tree.showIcon = true
    tree.defaultExpandAll = true
    tree.multiple = true
    tree.draggable = true
  }))
})`

function folderTitle(text: string): ReturnType<typeof h> {
  return h('span', {}, [glyph('▣', '#faad14'), ' ', text])
}

function renderDirectory(): HTMLElement {
  const treeData: TreeNode[] = [
    {
      title: folderTitle('parent 0'),
      key: '0-0',
      children: [
        {title: folderTitle('leaf 0-0'), key: '0-0-0', isLeaf: true},
        {title: folderTitle('leaf 0-1'), key: '0-0-1', isLeaf: true},
      ],
    },
    {
      title: folderTitle('parent 1'),
      key: '0-1',
      children: [
        {title: folderTitle('leaf 1-0'), key: '0-1-0', isLeaf: true},
        {title: folderTitle('leaf 1-1'), key: '0-1-1', isLeaf: true},
      ],
    },
  ]
  const element = tree((host) => {
    host.treeData = treeData
    host.showIcon = true
    host.defaultExpandAll = true
    host.multiple = true
    host.draggable = true
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const directoryTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'directory',
  title: '目录',
  description: '上游 `a-directory-tree` 没有独立标签；这里用 `antdwc-tree` + 文件夹标题 VNode + `defaultExpandAll` / `multiple` / `draggable` 等价表达。',
  code: directoryCode,
  render: renderDirectory,
}
