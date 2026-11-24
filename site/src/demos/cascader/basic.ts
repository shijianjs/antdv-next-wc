import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {provinceOptions, shell, stateLine, valueText} from './shared'
import './cascader-demo.css'

const code = `const options = [{
  value: 'zhejiang', label: 'Zhejiang',
  children: [{value: 'hangzhou', label: 'Hangzhou',
    children: [{value: 'xihu', label: 'West Lake'}]}],
}, {
  value: 'jiangsu', label: 'Jiangsu',
  children: [{value: 'nanjing', label: 'Nanjing',
    children: [{value: 'zhonghuamen', label: 'Zhong Hua Men'}]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'value: undefined'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Province / city / district cascade. */
export const basicCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'basic',
  title: '基本',
  description: '`options` 提供省市区数据，`antdwc-change` 的 detail 为 `[value, selectedOptions]`。',
  code,
  render: () => {
    const state = stateLine('value: undefined')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.placeholder = 'Please select'
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    })
    return shell(cascader as HTMLElement, state)
  },
}
