import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './tree-select-demo.css'

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    key: '0-0',
    children: [{title: 'Child Node1', value: '0-0-0', key: '0-0-0'}],
  },
  {
    title: 'Node2',
    value: '0-1',
    key: '0-1',
    children: [
      {title: 'Child Node3', value: '0-1-0', key: '0-1-0'},
      {title: 'Child Node4', value: '0-1-1', key: '0-1-1'},
      {title: 'Child Node5', value: '0-1-2', key: '0-1-2'},
    ],
  },
]

const code = `const treeData = ${JSON.stringify(treeData, null, 2)}

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.treeCheckable = true
  element.showCheckedStrategy = 'SHOW_PARENT'
  element.value = ['0-0-0']
  element.placeholder = 'Please select'
  element.style.width = '100%'
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})`

/** Checkable tree returning parent values. */
export const checkableTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'checkable',
  title: '可勾选',
  description: '`treeCheckable` 开启勾选，`showCheckedStrategy="SHOW_PARENT"` 让回填值是父节点。',
  code,
  render: () => {
    const state = stateLine("value: ['0-0-0']")
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = treeData
      element.treeCheckable = true
      element.showCheckedStrategy = 'SHOW_PARENT'
      element.value = ['0-0-0']
      element.placeholder = 'Please select'
      element.style.width = '100%'
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
        state.textContent = `value: ${JSON.stringify((event as CustomEvent).detail)}`
      })
    })
    return create('div', (element) => {
      element.append(select, state)
    })
  },
}
