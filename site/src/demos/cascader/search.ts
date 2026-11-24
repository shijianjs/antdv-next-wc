import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {provinceOptions, shell, stateLine, valueText} from './shared'
import './cascader-demo.css'

const code = `const options = [{
  value: 'zhejiang', label: 'Zhejiang',
  children: [{value: 'hangzhou', label: 'Hangzhou',
    children: [{value: 'xihu', label: 'West Lake'}, {value: 'xiasha', label: 'Xia Sha', disabled: true}]}],
}, {
  value: 'jiangsu', label: 'Jiangsu',
  children: [{value: 'nanjing', label: 'Nanjing',
    children: [{value: 'zhonghuamen', label: 'Zhong Hua men'}]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'search: -'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.showSearch = {
    filter: (input, path) => path.some(option => option.label.toLowerCase().includes(input.toLowerCase())),
    onSearch: value => { state.textContent = 'search: ' + value },
  }
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Search filters the whole path; disabled leaf stays unselectable. */
export const searchCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'search',
  title: '搜索',
  description: '`showSearch` 传对象：`filter(input, path)` 匹配整条路径，`onSearch` 把输入写进状态行。',
  code,
  render: () => {
    const state = stateLine('search: -')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.placeholder = 'Please select'
      node.showSearch = {
        filter: (input: string, path: {label?: string}[]) => (
          path.some(option => String(option.label).toLowerCase().includes(input.toLowerCase()))
        ),
        onSearch: (value: string) => {
          state.textContent = `search: ${value}`
        },
      }
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    })
    return shell(cascader, state)
  },
}
