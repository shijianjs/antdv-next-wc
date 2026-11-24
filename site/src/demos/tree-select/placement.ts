import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stateLine} from './shared'
import './tree-select-demo.css'

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {value: 'leaf1', title: 'leaf1'},
          {value: 'leaf2', title: 'leaf2'},
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [{value: 'leaf3', title: 'leaf3'}],
      },
    ],
  },
]

const code = `const treeData = ${JSON.stringify(treeData, null, 2)}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  const select = create('antdwc-tree-select', picker => {
    picker.treeData = treeData
    picker.placement = 'topLeft'
    picker.popupMatchSelectWidth = false
    picker.treeDefaultExpandAll = true
    picker.allowClear = true
    picker.placeholder = 'Please select'
    picker.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto', minWidth: '300px'}}}
  })
  const buttons = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map(placement =>
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = placement
      button.addEventListener('click', () => {
        picker.placement = placement
      })
    }),
  )
  element.append(...buttons, select)
})`

/** Popup placement controlled by four buttons. */
export const placementTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'placement',
  title: '弹出位置',
  description:
    '四个按钮直接写 `placement`（避开 radio-group 点击不更新的问题）；`popupMatchSelectWidth=false` 让浮层最宽 300px。',
  code,
  render: () => {
    const state = stateLine('placement: topLeft')
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = treeData
      element.placement = 'topLeft'
      element.popupMatchSelectWidth = false
      element.treeDefaultExpandAll = true
      element.allowClear = true
      element.placeholder = 'Please select'
      element.style.width = '300px'
      element.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto', minWidth: '300px'}}}
    })
    const controls = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((placement) => button(
      placement,
      () => {
        select.placement = placement as typeof select.placement
        state.textContent = `placement: ${placement}`
      },
      'primary',
    ))
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(create('antdwc-flex', (row) => {
        row.gap = 'small'
        row.append(...controls.slice(0, 2))
      }), create('antdwc-flex', (row) => {
        row.gap = 'small'
        row.append(...controls.slice(2))
      }), select, state)
    })
  },
}
