import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, stateLine, tree, type TreeNode} from './shared'
import './tree-demo.css'

const styleCode = `const treeData = [{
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

const classes = { root: 'tree-demo-root', item: 'tree-demo-item', itemTitle: 'tree-demo-item-title' }
const styles = {
  root: { border: '2px solid #d9d9d9', borderRadius: 4, padding: 8 },
  item: { margin: '2px 0' },
}
const stylesByProps = info => info.props.checkable ? {} : {
  root: { border: '2px solid #E5D9F2', borderRadius: 4, padding: 8 },
}

const checked = create('antdwc-tree', element => {
  element.treeData = treeData
  element.checkable = true
  element.autoExpandParent = true
  element.classes = classes
  element.styles = styles
})

const selectable = create('antdwc-tree', element => {
  element.treeData = treeData
  element.checkable = false
  element.autoExpandParent = true
  element.expandedKeys = ['0-0-0', '0-0-1']
  element.selectedKeys = ['0-0-1']
  element.checkedKeys = ['0-0-0', '0-0-1']
  element.classes = classes
  element.styles = stylesByProps
})

return create('div', element => {
  element.className = 'tree-demo-stack'
  element.append(checked, selectable)
})`

function renderStyle(): HTMLElement {
  const treeData: TreeNode[] = [{
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        children: [
          {title: 'leaf', key: '0-0-0-0'},
          {title: 'leaf', key: '0-0-0-1'},
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        children: [{title: 'leaf', key: '0-0-1-0'}],
      },
    ],
  }]
  const classes = {root: 'tree-demo-root', item: 'tree-demo-item', itemTitle: 'tree-demo-item-title'}
  const styles = {
    root: {border: '2px solid #d9d9d9', borderRadius: 4, padding: 8},
    item: {margin: '2px 0'},
  }
  const checked = tree((host) => {
    host.treeData = treeData
    host.checkable = true
    host.autoExpandParent = true
    host.classes = classes as never
    host.styles = styles as never
  })
  const selectable = tree((host) => {
    host.treeData = treeData
    host.checkable = false
    host.autoExpandParent = true
    host.expandedKeys = ['0-0-0', '0-0-1']
    host.selectedKeys = ['0-0-1']
    host.checkedKeys = ['0-0-0', '0-0-1']
    host.classes = classes as never
    host.styles = ((info: {props: {checkable?: boolean}}) => info.props.checkable ? {} : {
      root: {border: '2px solid #E5D9F2', borderRadius: 4, padding: 8},
    }) as never
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-stack'
  frame.append(checked, selectable, stateLine('classes: root · item · itemTitle; styles: root border + item margin'))
  return frame
}

export const styleClassTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '`classes` 标出 root/item/itemTitle，但 light DOM 的样式进不了 shadow DOM；可见的边框与间距由 `styles` 对象（或按 props 求值的函数）提供。',
  code: styleCode,
  render: renderStyle,
}

const semanticCode = `const treeData = [{
  title: 'parent 1',
  key: '0-0',
  icon: '☺',
  children: [
    { title: 'leaf', key: '0-0-0', icon: '☺' },
    { title: 'leaf', key: '0-0-1', icon: ({ selected }) => selected ? '☹' : '☺' },
  ],
}]

const classes = {
  root: 'tree-demo-semantic-root',
  item: 'tree-demo-semantic-item',
  itemIcon: 'tree-demo-semantic-icon',
  itemTitle: 'tree-demo-semantic-title',
  itemSwitcher: 'tree-demo-semantic-switcher',
}
const styles = {
  root: { border: '2px solid #91caff', borderRadius: 8, padding: 8 },
  item: { backgroundColor: '#f6ffed' },
  itemIcon: { color: '#1677ff' },
  itemTitle: { color: '#0958d9' },
  itemSwitcher: { color: '#52c41a' },
}

return create('div', element => {
  element.className = 'tree-demo-stack'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = treeData
    tree.showIcon = true
    tree.defaultExpandAll = true
    tree.defaultSelectedKeys = ['0-0-0']
    tree.classes = classes
    tree.styles = styles
    tree.switcherIcon = '⌄'
  }), create('div', state => {
    state.className = 'tree-demo-state'
    state.textContent = 'root · item · itemIcon · itemTitle · itemSwitcher'
  }))
})`

function renderSemantic(): HTMLElement {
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
  const classes = {
    root: 'tree-demo-semantic-root',
    item: 'tree-demo-semantic-item',
    itemIcon: 'tree-demo-semantic-icon',
    itemTitle: 'tree-demo-semantic-title',
    itemSwitcher: 'tree-demo-semantic-switcher',
  }
  const styles = {
    root: {border: '2px solid #91caff', borderRadius: 8, padding: 8},
    item: {backgroundColor: '#f6ffed'},
    itemIcon: {color: '#1677ff'},
    itemTitle: {color: '#0958d9'},
    itemSwitcher: {color: '#52c41a'},
  }
  const element = tree((host) => {
    host.treeData = treeData
    host.showIcon = true
    host.defaultExpandAll = true
    host.defaultSelectedKeys = ['0-0-0']
    host.classes = classes as never
    host.styles = styles as never
    host.switcherIcon = glyph('⌄', '#1677ff')
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-stack'
  frame.append(element, stateLine('root · item · itemIcon · itemTitle · itemSwitcher'))
  return frame
}

export const semanticTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: '_semantic',
  title: '语义化结构',
  description: '`classes` 与 `styles` 同步覆盖 root/item/itemIcon/itemTitle/itemSwitcher；`showIcon` + `defaultExpandAll` + 选中态让五个槽位都出现在同一棵树里。',
  code: semanticCode,
  render: renderSemantic,
}
