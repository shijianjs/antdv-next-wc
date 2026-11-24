import type {DemoDefinition} from '../../docs/demo/types'
import {button, makeDeepTree, stateLine, tree, updateTreeData, type TreeNode} from './shared'
import './tree-demo.css'

const dynamicCode = `const treeData = [
  { title: 'Expand to load', key: '0' },
  { title: 'Expand to load', key: '1' },
  { title: 'Tree Node', key: '2', isLeaf: true },
]

const update = (list, key, children) => list.map(node => {
  if (node.key === key) return { ...node, children }
  if (node.children) return { ...node, children: update(node.children, key, children) }
  return node
})

const tree = create('antdwc-tree', element => {
  element.treeData = treeData
  element.loadData = ({ key, children }) => new Promise(resolve => {
    if (children) {
      resolve()
      return
    }
    setTimeout(() => {
      tree.treeData = update(tree.treeData, key, [
        { title: 'Child Node', key: key + '-0' },
        { title: 'Child Node', key: key + '-1' },
      ])
      resolve()
    }, 800)
  })
})

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(tree)
})`

function renderDynamic(): HTMLElement {
  const element = tree((host) => {
    host.treeData = [
      {title: 'Expand to load', key: '0'},
      {title: 'Expand to load', key: '1'},
      {title: 'Tree Node', key: '2', isLeaf: true},
    ]
    host.loadData = ({key, children}: {key: string; children?: TreeNode[]}) => new Promise<void>((resolve) => {
      if (children) {
        resolve()
        return
      }
      setTimeout(() => {
        host.treeData = updateTreeData(host.treeData as TreeNode[], key, [
          {title: 'Child Node', key: `${key}-0`},
          {title: 'Child Node', key: `${key}-1`},
        ]) as never
        resolve()
      }, 800)
    })
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const dynamicTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'dynamic',
  title: '异步数据加载',
  description: '`loadData` 是宿主函数字段；展开时延迟写入新的 `treeData`，并用 `isLeaf` 标记无需再加载的节点。',
  code: dynamicCode,
  render: renderDynamic,
}

const bigDataCode = `const treeData = []
for (let i = 0; i < 100; i += 1) {
  const children = []
  for (let j = 0; j < 100; j += 1) {
    children.push({ title: 'child ' + i + '-' + j, key: 'l-' + i + '-' + j })
  }
  treeData.push({ title: 'parent ' + i, key: 'l-' + i, children })
}

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = treeData
    tree.defaultExpandAll = true
    tree.height = 400
  }))
})`

function renderBigData(): HTMLElement {
  const treeData: TreeNode[] = []
  for (let i = 0; i < 100; i += 1) {
    const children: TreeNode[] = []
    for (let j = 0; j < 100; j += 1) {
      children.push({title: `child ${i}-${j}`, key: `l-${i}-${j}`})
    }
    treeData.push({title: `parent ${i}`, key: `l-${i}`, children})
  }
  const element = tree((host) => {
    host.treeData = treeData
    host.defaultExpandAll = true
    host.height = 400
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const bigDataTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'big-data',
  title: '大数据',
  description: '100 × 100 = 10,000 个节点，`height=400` 触发虚拟滚动；`defaultExpandAll` 让首屏就是全展开状态。',
  code: bigDataCode,
  render: renderBigData,
}

const virtualCode = `function dig(path = '0', level = 3) {
  const list = []
  for (let index = 0; index < 10; index += 1) {
    const key = path + '-' + index
    const node = { title: key, key }
    if (level > 0) node.children = dig(key, level - 1)
    list.push(node)
  }
  return list
}

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(create('antdwc-tree', tree => {
    tree.treeData = dig()
    tree.height = 233
    tree.defaultExpandAll = true
  }))
})`

function renderVirtual(): HTMLElement {
  const dig = (path = '0', level = 3): TreeNode[] => {
    const list: TreeNode[] = []
    for (let index = 0; index < 10; index += 1) {
      const key = `${path}-${index}`
      const node: TreeNode = {title: key, key}
      if (level > 0) node.children = dig(key, level - 1)
      list.push(node)
    }
    return list
  }
  const element = tree((host) => {
    host.treeData = dig()
    host.height = 233
    host.defaultExpandAll = true
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element)
  return frame
}

export const virtualScrollTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'virtual-scroll',
  title: '虚拟滚动',
  description: '`height=233` 切换为虚拟列表；标题保持默认节点 key，10 × 10 × 10 × 10 共 10,000 个节点。',
  code: virtualCode,
  render: renderVirtual,
}

const scrollCode = `const TARGET = '0-1-1-1-1'

function createTree(key = '0', level = 1) {
  return {
    key,
    title: key,
    ...(level < 5 ? { children: [0, 1].map(index => createTree(key + '-' + index, level + 1)) } : {}),
  }
}

const tree = create('antdwc-tree', element => {
  element.treeData = [createTree()]
  element.height = 200
})

const button = create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'scrollTo: ' + TARGET
  element.addEventListener('click', async () => {
    tree.expandedKeys = ['0', '0-1', '0-1-1', '0-1-1-1']
    await Promise.resolve()
    tree.scrollTo({ key: TARGET, align: 'top' })
  })
})

return create('div', element => {
  element.className = 'tree-demo-stack'
  element.append(button, tree)
})`

function renderScroll(): HTMLElement {
  const target = '0-1-1-1-1'
  const element = tree((host) => {
    host.treeData = [makeDeepTree()]
    host.height = 200
  })
  const action = button(`scrollTo: ${target}`, async () => {
    element.expandedKeys = ['0', '0-1', '0-1-1', '0-1-1-1']
    await Promise.resolve()
    ;(element as unknown as {scrollTo: (options: {key: string; align: string}) => void}).scrollTo({key: target, align: 'top'})
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-stack'
  frame.append(action, element, stateLine(`target: ${target}`))
  return frame
}

export const scrollToTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'scroll-to',
  title: '滚动到嵌套节点',
  description: '先把目标节点的父链写入 `expandedKeys`，再调用元素暴露的 `scrollTo({key, align})`；`scrollTo` 方法由 wrapper 的 `expose` 镜像到宿主。',
  code: scrollCode,
  render: renderScroll,
}

const draggableCode = `const treeData = []
for (let i = 0; i < 3; i += 1) {
  const node = { title: '0-' + i, key: '0-' + i }
  if (i < 2) {
    node.children = []
    for (let j = 0; j < 3; j += 1) {
      node.children.push({ title: '0-' + i + '-' + j, key: '0-' + i + '-' + j })
    }
  }
  treeData.push(node)
}

const tree = create('antdwc-tree', element => {
  element.treeData = treeData
  element.draggable = true
  element.blockNode = true
  element.expandedKeys = ['0-0', '0-1']
})

tree.addEventListener('antdwc-drop', event => {
  const info = event.detail
  const dropKey = info.node.key
  const dragKey = info.dragNode.key
  const dropPosition = info.dropPosition - Number(info.node.pos.split('-').pop())
  const data = [...tree.treeData]
  let dragNode = null

  const loop = (nodes, key, callback) => {
    for (let index = 0; index < nodes.length; index += 1) {
      if (nodes[index].key === key) return callback(nodes[index], index, nodes)
      if (nodes[index].children) {
        const found = loop(nodes[index].children, key, callback)
        if (found) return found
      }
    }
  }

  loop(data, dragKey, (node, index, nodes) => {
    nodes.splice(index, 1)
    dragNode = node
  })
  if (!info.dropToGap) {
    loop(data, dropKey, node => {
      node.children = node.children || []
      node.children.unshift(dragNode)
    })
  } else {
    loop(data, dropKey, (_node, index, nodes) => {
      nodes.splice(dropPosition < 0 ? index : index + 1, 0, dragNode)
    })
  }
  tree.treeData = data
})

return create('div', element => {
  element.className = 'tree-demo-frame'
  element.append(tree)
})`

function renderDraggable(): HTMLElement {
  const treeData: TreeNode[] = []
  for (let i = 0; i < 3; i += 1) {
    const node: TreeNode = {title: `0-${i}`, key: `0-${i}`}
    if (i < 2) {
      node.children = []
      for (let j = 0; j < 3; j += 1) node.children.push({title: `0-${i}-${j}`, key: `0-${i}-${j}`})
    }
    treeData.push(node)
  }
  const element = tree((host) => {
    host.treeData = treeData
    host.draggable = true
    host.blockNode = true
    host.expandedKeys = ['0-0', '0-1']
  })
  element.addEventListener('antdwc-drop', (event) => {
    const info = (event as CustomEvent).detail as {
      node: {key: string; pos: string; children?: TreeNode[]}
      dragNode: TreeNode
      dropPosition: number
      dropToGap: boolean
    }
    const dropKey = info.node.key
    const dragKey = info.dragNode.key
    const dropPosition = info.dropPosition - Number(info.node.pos.split('-').pop())
    const data = [...(element.treeData as TreeNode[])]
    let dragNode: TreeNode | null = null
    const loop = (nodes: TreeNode[], key: string, callback: (node: TreeNode, index: number, list: TreeNode[]) => boolean | void): boolean => {
      for (let index = 0; index < nodes.length; index += 1) {
        if (nodes[index]!.key === key) return Boolean(callback(nodes[index]!, index, nodes))
        if (nodes[index]!.children) {
          const found = loop(nodes[index]!.children!, key, callback)
          if (found) return true
        }
      }
      return false
    }
    loop(data, dragKey, (node, index, nodes) => {
      nodes.splice(index, 1)
      dragNode = node
    })
    if (!dragNode) return
    if (!info.dropToGap) {
      loop(data, dropKey, (node) => {
        node.children = node.children ?? []
        node.children.unshift(dragNode!)
      })
    } else {
      loop(data, dropKey, (_node, index, nodes) => {
        nodes.splice(dropPosition < 0 ? index : index + 1, 0, dragNode!)
      })
    }
    element.treeData = data as never
  })
  const frame = document.createElement('div')
  frame.className = 'tree-demo-frame'
  frame.append(element, stateLine('drag a node to a gap or onto another node'))
  return frame
}

export const draggableTreeDemo: DemoDefinition = {
  component: 'tree',
  slug: 'draggable',
  title: '拖动示例',
  description: '`antdwc-drop` 的 detail 保留上游 `{node, dragNode, dropPosition, dropToGap}`；修改后的树数组写回 `treeData`。',
  code: draggableCode,
  render: renderDraggable,
}
