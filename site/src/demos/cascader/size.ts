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

const sizes = ['large', 'middle', 'small']
return create('div', node => {
  node.className = 'cascader-demo-shell'
  for (const size of sizes) {
    const cascader = create('antdwc-cascader', el => {
      el.options = options
      el.size = size
    })
    node.append(cascader)
  }
  node.append(create('div', el => {
    el.className = 'cascader-demo-state'
    el.textContent = 'large · middle · small'
  }))
})`

/** Three control sizes. */
export const sizeCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'size',
  title: '大小',
  description: '`size` 依次为 `large`、默认 `middle`、`small`，三个实例共享同一份 options。',
  code,
  render: () => {
    const state = stateLine('large · middle · small')
    const sizes = ['large', 'middle', 'small'] as const
    const fields = sizes.map(size => create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.size = size
    }))
    return shell(...fields, state)
  },
}
