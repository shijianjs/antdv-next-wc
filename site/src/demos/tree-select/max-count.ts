import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './tree-select-demo.css'

const MAX_COUNT = 3

const treeData = [
  {
    title: 'Parent 1',
    value: 'parent1',
    children: [
      {title: 'Child 1-1', value: 'child1-1'},
      {title: 'Child 1-2', value: 'child1-2'},
    ],
  },
  {
    title: 'Parent 2',
    value: 'parent2',
    children: [
      {title: 'Child 2-1', value: 'child2-1'},
      {title: 'Child 2-2', value: 'child2-2'},
    ],
  },
]

const code = `const treeData = ${JSON.stringify(treeData, null, 2)}
const count = create('span', element => { element.textContent = '1 / 3' })
const suffix = slot('suffix', count, ' ▾')

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.multiple = true
  element.treeCheckable = true
  element.maxCount = 3
  element.showCheckedStrategy = 'SHOW_CHILD'
  element.value = ['child1-1']
  element.placeholder = 'Please select'
  element.style.width = '100%'
  element.append(suffix)
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
    count.textContent = event.detail.length + ' / 3'
  })
})`

/** Max count with a dynamic suffix counter. */
export const maxCountTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'maxCount',
  title: '最大选中数量',
  description:
    '`maxCount=3` 限制多选数量；`suffix` slot 实时显示 `已选 / 上限`，超过后选项变为不可选。',
  code,
  render: () => {
    const state = stateLine('selected: 1 / 3')
    const count = create('span', (element) => { element.textContent = '1 / 3' })
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = treeData
      element.multiple = true
      element.treeCheckable = true
      element.maxCount = MAX_COUNT
      element.showCheckedStrategy = 'SHOW_CHILD'
      element.value = ['child1-1']
      element.placeholder = 'Please select'
      element.style.width = '100%'
      element.append(slot('suffix', count, ' ▾'))
      element.addEventListener('antdwc-update-value', (event) => {
        const value = (event as CustomEvent<string[]>).detail
        element.value = value
        const text = `${value.length} / ${MAX_COUNT}`
        count.textContent = text
        state.textContent = `selected: ${text}`
      })
    })
    return create('div', (element) => {
      element.append(select, state)
    })
  },
}
