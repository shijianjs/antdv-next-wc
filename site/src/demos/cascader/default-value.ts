import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {simpleOptions, shell, stateLine, valueText} from './shared'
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
  node.textContent = "default: ['zhejiang','hangzhou','xihu']"
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.defaultValue = ['zhejiang', 'hangzhou', 'xihu']
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Default value specified by a path array. */
export const defaultValueCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'default-value',
  title: '默认值',
  description: '`defaultValue` 用路径数组指定默认选中项，改动后由 `antdwc-change` 回写状态。',
  code,
  render: () => {
    const state = stateLine("default: ['zhejiang','hangzhou','xihu']")
    const cascader = create('antdwc-cascader', (node) => {
      node.options = simpleOptions
      node.defaultValue = ['zhejiang', 'hangzhou', 'xihu']
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    })
    return shell(cascader, state)
  },
}
