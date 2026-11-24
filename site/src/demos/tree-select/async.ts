import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './tree-select-demo.css'

type TreeNode = {
  id?: string | number
  pId?: string | number
  value: string
  title: string
  isLeaf?: boolean
}

const treeData: TreeNode[] = [
  {id: 1, pId: 0, value: '1', title: 'Expand to load'},
  {id: 2, pId: 0, value: '2', title: 'Expand to load'},
  {id: 3, pId: 0, value: '3', title: 'Tree Node', isLeaf: true},
]

const code = `const treeData = ${JSON.stringify(treeData, null, 2)}

return create('antdwc-tree-select', element => {
  let data = treeData.slice()
  element.treeData = data
  element.treeDataSimpleMode = true
  element.placeholder = 'Please select'
  element.style.width = '100%'
  element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
  element.loadData = node => new Promise(resolve => {
    setTimeout(() => {
      const suffix = Math.random().toString(36).slice(2, 6)
      data = data.concat([
        {id: suffix + 'a', pId: node.id, value: suffix + 'a', title: 'Expand to load'},
        {id: suffix + 'b', pId: node.id, value: suffix + 'b', title: 'Tree Node', isLeaf: true},
      ])
      element.treeData = data
      resolve()
    }, 300)
  })
})`

/** Simple-mode nodes loaded lazily through `loadData`. */
export const asyncTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'async',
  title: '异步加载',
  description:
    '`treeDataSimpleMode` + `loadData`：展开节点 300ms 后追加两个子节点，加载状态由组件内部维护。',
  code,
  render: () => {
    const state = stateLine('nodes: 3')
    let data: TreeNode[] = treeData.slice()
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = data
      element.treeDataSimpleMode = true
      element.placeholder = 'Please select'
      element.style.width = '100%'
      element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
      ;(element as unknown as {loadData: (node: {id?: string | number}) => Promise<void>}).loadData = ({id}) => new Promise<void>((resolve) => {
        window.setTimeout(() => {
          const suffix = Math.random().toString(36).slice(2, 6)
          data = data.concat([
            {id: `${suffix}a`, pId: id, value: `${suffix}a`, title: 'Expand to load'},
            {id: `${suffix}b`, pId: id, value: `${suffix}b`, title: 'Tree Node', isLeaf: true},
          ])
          element.treeData = data
          state.textContent = `nodes: ${data.length}`
          resolve()
        }, 300)
      })
    })
    return create('div', (element) => {
      element.append(select, state)
    })
  },
}
