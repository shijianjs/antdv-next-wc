import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {basicTree, leafTitle} from './shared'
import './tree-select-demo.css'

const code = `const treeData = [{
  value: 'parent 1',
  title: 'parent 1',
  children: [{
    value: 'parent 1-0',
    title: 'parent 1-0',
    children: [
      {value: 'leaf1', title: 'my leaf'},
      {value: 'leaf2', title: 'your leaf'},
    ],
  }, {
    value: 'parent 1-1',
    title: 'parent 1-1',
    children: [{value: 'sss', title: window.h('b', {style: {color: '#08c'}}, 'sss')}],
  }],
}]

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.multiple = true
  element.showSearch = true
  element.allowClear = true
  element.treeDefaultExpandAll = true
  element.placeholder = 'Please select'
  element.style.width = '100%'
  element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
})`

/** Multi-select tree with search and clear. */
export const multipleTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'multiple',
  title: '多选',
  description: '`multiple` + `showSearch` + `allowClear`，`sss` 节点标题用 VNode 高亮。',
  code,
  render: () => create('antdwc-tree-select', (element) => {
    element.treeData = basicTree.map((node) => ({
      ...node,
      children: node.children.map((child) => ({
        ...child,
        children: child.children.map((leaf) => (
          leaf.value === 'sss' ? {...leaf, title: leafTitle('sss')} : leaf
        )),
      })),
    }))
    element.multiple = true
    element.showSearch = true
    element.allowClear = true
    element.treeDefaultExpandAll = true
    element.placeholder = 'Please select'
    element.style.width = '100%'
    element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
  }),
}
