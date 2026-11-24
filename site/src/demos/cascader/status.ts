import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {shell, stateLine} from './shared'
import './cascader-demo.css'

const code = `const empty = []
const error = create('antdwc-cascader', node => {
  node.options = empty
  node.status = 'error'
  node.placeholder = 'Error'
})
const warning = create('antdwc-cascader', node => {
  node.options = empty
  node.status = 'warning'
  node.multiple = true
  node.placeholder = 'Warning multiple'
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(error, warning, create('div', hint => {
    hint.className = 'cascader-demo-state'
    hint.textContent = 'status: error · warning multiple'
  }))
})`

/** Error / warning status with empty options. */
export const statusCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'status',
  title: '自定义状态',
  description: '`status="error"` 与 `status="warning"` 各配一组空 options，警告态同时启用 `multiple`。',
  code,
  render: () => {
    const error = create('antdwc-cascader', (node) => {
      node.options = []
      node.status = 'error'
      node.placeholder = 'Error'
    })
    const warning = create('antdwc-cascader', (node) => {
      node.options = []
      node.status = 'warning'
      node.multiple = true
      node.placeholder = 'Warning multiple'
    })
    return shell(error, warning, stateLine('status: error · warning multiple'))
  },
}
