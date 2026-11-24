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
  node.expandTrigger = 'hover'
  node.displayRender = labels => labels[labels.length - 1]
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Hover expands the next column; display only the deepest label. */
export const hoverCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'hover',
  title: '移入展开',
  description: '`expandTrigger="hover"` 悬停展开下一列；`displayRender` 只显示最深一层标签。',
  code,
  render: () => {
    const state = stateLine('value: undefined')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.expandTrigger = 'hover'
      node.displayRender = (labels: string[]) => labels[labels.length - 1]
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    })
    return shell(cascader, state)
  },
}
