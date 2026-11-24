import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {fieldOptions, shell, stateLine, valueText} from './shared'
import './cascader-demo.css'

const code = `const options = [{
  code: 'zhejiang', name: 'Zhejiang',
  items: [{code: 'hangzhou', name: 'Hangzhou', items: [{code: 'xihu', name: 'West Lake'}]}],
}, {
  code: 'jiangsu', name: 'Jiangsu',
  items: [{code: 'nanjing', name: 'Nanjing', items: [{code: 'zhonghuamen', name: 'Zhong Hua Men'}]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'value: undefined'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.fieldNames = {label: 'name', value: 'code', children: 'items'}
  node.placeholder = 'Please select'
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Custom option field names. */
export const fieldsNameCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'fields-name',
  title: '自定义字段名',
  description: '`fieldNames` 把 `label` / `value` / `children` 映射到 `name` / `code` / `items`。',
  code,
  render: () => {
    const state = stateLine('value: undefined')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = fieldOptions as never
      node.fieldNames = {label: 'name', value: 'code', children: 'items'}
      node.placeholder = 'Please select'
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    })
    return shell(cascader, state)
  },
}
