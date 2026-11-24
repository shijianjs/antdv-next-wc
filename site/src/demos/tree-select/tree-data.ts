import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './tree-select-demo.css'

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    children: [
      {title: 'Child Node1', value: '0-0-1'},
      {title: 'Child Node2', value: '0-0-2'},
    ],
  },
  {title: 'Node2', value: '0-1'},
]

const code = `const treeData = ${JSON.stringify(treeData, null, 2)}

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.treeDefaultExpandAll = true
  element.placeholder = 'Please select'
  element.style.width = '100%'
  element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
})`

/** JSON `treeData` builds the whole tree without extra markup. */
export const treeDataTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'treeData',
  title: '从数据直接生成',
  description: '`treeData` 直接生成两级树，默认展开；不需要手写子节点 DOM。',
  code,
  render: () => create('antdwc-tree-select', (element) => {
    element.treeData = treeData
    element.treeDefaultExpandAll = true
    element.placeholder = 'Please select'
    element.style.width = '100%'
    element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
  }),
}
