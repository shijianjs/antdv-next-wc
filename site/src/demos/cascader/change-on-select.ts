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
  node.textContent = 'value: undefined · changeOnSelect'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.changeOnSelect = true
  node.addEventListener('antdwc-change', event => {
    node.value = event.detail[0]
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Allows selecting a parent level without descending to a leaf. */
export const changeOnSelectCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'change-on-select',
  title: '选择即改变',
  description: '`changeOnSelect` 允许只选父级；值受控，`change` 后把 `detail[0]` 写回 `value`。',
  code,
  render: () => {
    const state = stateLine('value: undefined · changeOnSelect')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.changeOnSelect = true
      node.addEventListener('antdwc-change', (event) => {
        const value = (event as CustomEvent).detail[0]
        node.value = value
        state.textContent = `value: ${valueText(value)}`
      })
    })
    return shell(cascader, state)
  },
}
