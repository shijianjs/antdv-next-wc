import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {basicTree, leafTitle, stateLine} from './shared'
import './tree-select-demo.css'

const code = `const treeData = [{
  value: 'parent 1',
  title: 'parent 1',
  children: [{
    value: 'parent 1-0',
    title: 'parent 1-0',
    children: [
      {value: 'leaf1', title: 'leaf1'},
      {value: 'leaf2', title: 'leaf2'},
      {value: 'leaf3', title: 'leaf3'},
      {value: 'leaf4', title: 'leaf4'},
      {value: 'leaf5', title: 'leaf5'},
      {value: 'leaf11', title: window.h('b', {style: {color: '#08c'}}, 'leaf11')},
    ],
  }, {
    value: 'parent 1-1',
    title: 'parent 1-1',
    children: [{value: 'sss', title: 'sss'}],
  }],
}]

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.treeDefaultExpandAll = true
  element.allowClear = true
  element.style.width = '100%'
  element.placeholder = 'Please select'
  element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
})`

/** The most basic tree select: expand all and clearable. */
export const basicTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'basic',
  title: '基本',
  description:
    '`treeData` 驱动树结构，默认展开全部并允许清空；`leaf11` 的标题用 VNode 直接加粗着色，代替上游作用域插槽。',
  code,
  render: () => {
    const state = stateLine('value: none')
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = basicTree.map((node) => ({
        ...node,
        children: node.children.map((child) => ({
          ...child,
          children: child.children.map((leaf) => (
            leaf.value === 'leaf11' ? {...leaf, title: leafTitle('leaf11')} : leaf
          )),
        })),
      }))
      element.treeDefaultExpandAll = true
      element.allowClear = true
      element.placeholder = 'Please select'
      element.style.width = '100%'
      element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
        state.textContent = `value: ${String((event as CustomEvent).detail ?? 'none')}`
      })
    })
    const wrapper = create('div', (element) => {
      element.append(select, state)
    })
    return wrapper
  },
}
