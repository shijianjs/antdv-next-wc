import type {DemoDefinition} from '../../docs/demo/types'
import {basicTree, controlledTree, glyph, stateLine, tree} from './shared'
import './tree-demo.css'

const basicCode = `const treeData = [{
  title: 'parent 1',
  key: '0-0',
  children: [
    {
      title: 'parent 1-0',
      key: '0-0-0',
      disabled: true,
      children: [
        { title: 'leaf', key: '0-0-0-0', disableCheckbox: true },
        { title: 'leaf', key: '0-0-0-1' },
      ],
    },
    {
      title: 'parent 1-1',
      key: '0-0-1',
      children: [{ title: 'sss', key: '0-0-1-0' }],
    },
  ],
}]

const tree = create('antdwc-tree', element => {
  element.checkable = true
  element.treeData = treeData
  element.expandedKeys = ['0-0-0', '0-0-1']
  element.selectedKeys = ['0-0-1']
  element.checkedKeys = ['0-0-0', '0-0-1']
})

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(tree)
})`

function renderBasic(): HTMLElement {
  const element = tree((host) => {
    host.checkable = true
    host.treeData = basicTree
    host.expandedKeys = ['0-0-0', '0-0-1']
    host.selectedKeys = ['0-0-1']
    host.checkedKeys = ['0-0-0', '0-0-1']
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const basicTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'basic',
  title: '基本',
  description: '可勾选、可选中、禁用与默认展开；`expandedKeys` / `selectedKeys` / `checkedKeys` 都是宿主对象字段。',
  code: basicCode,
  render: renderBasic,
}

const controlledCode = `const treeData = [{
  title: '0-0',
  key: '0-0',
  children: [
    {
      title: '0-0-0',
      key: '0-0-0',
      children: [
        { title: '0-0-0-0', key: '0-0-0-0' },
        { title: '0-0-0-1', key: '0-0-0-1' },
        { title: '0-0-0-2', key: '0-0-0-2' },
      ],
    },
    {
      title: '0-0-1',
      key: '0-0-1',
      children: [
        { title: '0-0-1-0', key: '0-0-1-0' },
        { title: '0-0-1-1', key: '0-0-1-1' },
        { title: '0-0-1-2', key: '0-0-1-2' },
      ],
    },
    { title: '0-0-2', key: '0-0-2' },
  ],
}]

const state = create('div', element => {
  element.className = 'tree-demo-state'
  element.textContent = 'expanded: 0-0-0, 0-0-1'
})

const tree = create('antdwc-tree', element => {
  element.checkable = true
  element.treeData = treeData
  element.expandedKeys = ['0-0-0', '0-0-1']
  element.autoExpandParent = true
  element.checkedKeys = ['0-0-0']
  element.selectedKeys = []

  const keysOf = detail => Array.isArray(detail) ? detail[0] : detail
  element.addEventListener('antdwc-expand', event => {
    element.expandedKeys = keysOf(event.detail)
    element.autoExpandParent = false
    state.textContent = 'expanded: ' + element.expandedKeys.join(', ')
  })
  element.addEventListener('antdwc-check', event => {
    element.checkedKeys = keysOf(event.detail)
    state.textContent = 'checked: ' + element.checkedKeys.join(', ')
  })
  element.addEventListener('antdwc-select', event => {
    element.selectedKeys = keysOf(event.detail)
    state.textContent = 'selected: ' + element.selectedKeys.join(', ')
  })
})

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(tree, state)
})`

function renderControlled(): HTMLElement {
  const state = stateLine('expanded: 0-0-0, 0-0-1')
  const keysOf = (detail: unknown): Array<string | number> => {
    if (Array.isArray(detail)) return detail[0] as Array<string | number>
    return detail as Array<string | number>
  }
  const element = tree((host) => {
    host.checkable = true
    host.treeData = controlledTree
    host.expandedKeys = ['0-0-0', '0-0-1']
    host.autoExpandParent = true
    host.checkedKeys = ['0-0-0']
    host.selectedKeys = []
    host.addEventListener('antdwc-expand', (event) => {
      host.expandedKeys = keysOf((event as CustomEvent).detail)
      host.autoExpandParent = false
      state.textContent = `expanded: ${host.expandedKeys.join(', ')}`
    })
    host.addEventListener('antdwc-check', (event) => {
      host.checkedKeys = keysOf((event as CustomEvent).detail)
      state.textContent = `checked: ${host.checkedKeys.join(', ')}`
    })
    host.addEventListener('antdwc-select', (event) => {
      host.selectedKeys = keysOf((event as CustomEvent).detail)
      state.textContent = `selected: ${host.selectedKeys.join(', ')}`
    })
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element, state)
  return frame
}

export const controlledTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'basic-controlled',
  title: '受控操作示例',
  description: '把 `expand` / `check` / `select` 的 detail 写回宿主字段；`autoExpandParent` 在首次展开后关闭，避免父节点被强制展开。',
  code: controlledCode,
  render: renderControlled,
}

const blockCode = `const treeData = [{
  title: 'parent',
  key: '0',
  children: [
    { title: 'child 1', key: '0-0', disabled: true },
    { title: 'child 2', key: '0-1', disableCheckbox: true },
  ],
}]

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = treeData
    tree.checkable = true
    tree.defaultExpandAll = true
    tree.blockNode = true
    tree.selectedKeys = ['0-1']
  }))
})`

function renderBlock(): HTMLElement {
  const element = tree((host) => {
    host.treeData = [{
      title: 'parent',
      key: '0',
      children: [
        {title: 'child 1', key: '0-0', disabled: true},
        {title: 'child 2', key: '0-1', disableCheckbox: true},
      ],
    }]
    host.checkable = true
    host.defaultExpandAll = true
    host.blockNode = true
    host.selectedKeys = ['0-1']
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const blockNodeTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'block-node',
  title: '占据整行',
  description: '`blockNode` 让选中背景铺满整行；禁用节点与禁用复选框仍分别取 `disabled` / `disableCheckbox`。',
  code: blockCode,
  render: renderBlock,
}

const multipleLineCode = `const treeData = [{
  title: 'parent 1',
  key: '0-0',
  children: [
    {
      title: 'parent 1-0',
      key: '0-0-0',
      disabled: true,
      children: [
        { title: 'This is a very very very very long text', key: '0-0-0-0', disableCheckbox: true },
        { title: 'This is also a very very very very very long text', key: '0-0-0-1' },
      ],
    },
    {
      title: 'This is also a very very very very very long title',
      key: '0-0-1',
      children: [{ title: 'sss', key: '0-0-1-0' }],
    },
  ],
}]

const tree = create('antdwc-tree', element => {
  element.checkable = true
  element.treeData = treeData
  element.expandedKeys = ['0-0-0', '0-0-1']
  element.selectedKeys = ['0-0-1']
  element.checkedKeys = ['0-0-0', '0-0-1']
  element.style.width = '200px'
})

return create('div', element => {
  element.className = 'tree-demo-narrow'
  element.append(tree)
})`

function renderMultipleLine(): HTMLElement {
  const element = tree((host) => {
    host.treeData = [{
      title: 'parent 1',
      key: '0-0',
      children: [
        {
          title: 'parent 1-0',
          key: '0-0-0',
          disabled: true,
          children: [
            {title: 'This is a very very very very long text', key: '0-0-0-0', disableCheckbox: true},
            {title: 'This is also a very very very very very long text', key: '0-0-0-1'},
          ],
        },
        {
          title: 'This is also a very very very very very long title',
          key: '0-0-1',
          children: [{title: glyph('sss', '#1677ff'), key: '0-0-1-0'}],
        },
      ],
    }]
    host.checkable = true
    host.expandedKeys = ['0-0-0', '0-0-1']
    host.selectedKeys = ['0-0-1']
    host.checkedKeys = ['0-0-0', '0-0-1']
    host.style.width = '200px'
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-narrow'
  frame.append(element)
  return frame
}

export const multipleLineTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'multiple-line',
  title: '多行',
  description: '宽度收窄到 200px 后，长标题折行；`title` 可以直接是 VNode，蓝色 `sss` 就来自节点数据。',
  code: multipleLineCode,
  render: renderMultipleLine,
}
