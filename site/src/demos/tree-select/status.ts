import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './tree-select-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'stretch'
  element.append(
    create('antdwc-tree-select', picker => {
      picker.status = 'error'
      picker.placeholder = 'Error'
      picker.style.width = '100%'
    }),
    create('antdwc-tree-select', picker => {
      picker.status = 'warning'
      picker.multiple = true
      picker.placeholder = 'Warning multiple'
      picker.style.width = '100%'
    }),
  )
})`

/** Error / warning statuses. */
export const statusTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'status',
  title: '状态',
  description: '`status="error"` 与 `status="warning"` 分别是单选和多选；边框和图标随状态变色。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'middle'
    element.align = 'stretch'
    element.append(
      create('antdwc-tree-select', (picker) => {
        picker.status = 'error'
        picker.placeholder = 'Error'
        picker.style.width = '100%'
      }),
      create('antdwc-tree-select', (picker) => {
        picker.status = 'warning'
        picker.multiple = true
        picker.placeholder = 'Warning multiple'
        picker.style.width = '100%'
      }),
    )
  }),
}
