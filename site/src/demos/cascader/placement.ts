import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {provinceOptions, shell, stateLine} from './shared'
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

const placements = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']
const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'placement: topLeft'
})
const group = create('antdwc-radio-group', node => {
  node.value = 'topLeft'
  node.options = placements.map(value => ({value, label: value}))
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.placement = 'topLeft'
  node.className = 'cascader-demo-placement'
})
group.addEventListener('antdwc-change', event => {
  const value = event.detail.target.value
  cascader.placement = value
  state.textContent = 'placement: ' + value
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(group, cascader, state)
})`

/** Placement controlled by a radio group. */
export const placementCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'placement',
  title: '弹出位置',
  description: '`antdwc-radio-group` 切换 `placement`，四个取值对应弹层的四个角。',
  code,
  render: () => {
    const state = stateLine('placement: topLeft')
    const placements = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']
    const group = create('antdwc-radio-group', (node) => {
      node.value = 'topLeft'
      node.options = placements.map((value) => ({value, label: value}))
    })
    const cascader = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.placeholder = 'Please select'
      node.placement = 'topLeft'
      node.className = 'cascader-demo-placement'
    })
    group.addEventListener('antdwc-change', (event) => {
      const value = (event as CustomEvent).detail.target.value as 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'
      cascader.placement = value
      state.textContent = `placement: ${value}`
    })
    return shell(group, cascader, state)
  },
}
