import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './tree-select-demo.css'

const MAX_COUNT = 2

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    key: '0-0',
    children: [
      {title: 'Child Node1', value: '0-0-1', key: '0-0-1'},
      {title: 'Child Node2', value: '0-0-2', key: '0-0-2'},
    ],
  },
  {
    title: 'Node2',
    value: '0-1',
    key: '0-1',
    children: [
      {title: 'Child Node3', value: '0-1-1', key: '0-1-1'},
      {title: 'Child Node4', value: '0-1-2', key: '0-1-2'},
    ],
  },
]

const code = `const treeData = ${JSON.stringify(treeData, null, 2)}
const count = create('span', element => { element.textContent = '0 / 2' })
const suffix = slot('suffix', count, ' ▾')

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.treeCheckable = true
  element.showCheckedStrategy = 'SHOW_PARENT'
  element.maxCount = 2
  element.placeholder = 'please select'
  element.style.width = '100%'
  element.append(suffix)
  element.value = []
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
    count.textContent = event.detail.length + ' / 2'
  })
})`

/** `maxCount` has no effect under SHOW_PARENT. */
export const maxCountNoEffectTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'maxCountNoEffect',
  title: '最大选中数量不生效',
  description:
    '`showCheckedStrategy="SHOW_PARENT"` 时 `maxCount` 不生效：可以勾选超过 2 个父节点，suffix 只做计数展示。',
  code,
  render: () => {
    const state = stateLine('selected: 0 / 2 (maxCount ignored)')
    const count = create('span', (element) => { element.textContent = '0 / 2' })
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = treeData
      element.treeCheckable = true
      element.showCheckedStrategy = 'SHOW_PARENT'
      element.maxCount = MAX_COUNT
      element.placeholder = 'please select'
      element.style.width = '100%'
      element.value = []
      element.append(slot('suffix', count, ' ▾'))
      element.addEventListener('antdwc-update-value', (event) => {
        const value = (event as CustomEvent<string[]>).detail
        element.value = value
        count.textContent = `${value.length} / ${MAX_COUNT}`
        state.textContent = `selected: ${value.length} / ${MAX_COUNT} (maxCount ignored)`
      })
    })
    return create('div', (element) => {
      element.append(select, state)
    })
  },
}
