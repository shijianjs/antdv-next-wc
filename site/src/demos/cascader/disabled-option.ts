import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {shell, simpleOptions, stateLine, valueText} from './shared'
import './cascader-demo.css'

const options = simpleOptions.map((province) => (
  province.value === 'jiangsu' ? {...province, disabled: true} : province
))

const code = `const options = [{
  value: 'zhejiang', label: 'Zhejiang',
  children: [{value: 'hangzhou', label: 'Hangzhou',
    children: [{value: 'xihu', label: 'West Lake'}]}],
}, {
  value: 'jiangsu', label: 'Jiangsu', disabled: true,
  children: [{value: 'nanjing', label: 'Nanjing',
    children: [{value: 'zhonghuamen', label: 'Zhong Hua Men'}]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'value: undefined'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** A disabled option at the province level. */
export const disabledOptionCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'disabled-option',
  title: '禁用选项',
  description: '`options` 里的 `disabled` 直接禁用整个江苏分支，不能展开也不能选。',
  code,
  render: () => {
    const state = stateLine('value: undefined')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = options
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    })
    return shell(cascader, state)
  },
}
