import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {lazyOptions, shell, stateLine, type CascaderOption} from './shared'
import './cascader-demo.css'

const code = `const options = [
  {value: 'zhejiang', label: 'Zhejiang', isLeaf: false},
  {value: 'jiangsu', label: 'Jiangsu', isLeaf: false},
]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'loadData: waiting'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.changeOnSelect = true
  node.loadData = selectedOptions => {
    const target = selectedOptions[selectedOptions.length - 1]
    setTimeout(() => {
      target.children = [
        {label: target.label + ' Dynamic 1', value: 'dynamic1'},
        {label: target.label + ' Dynamic 2', value: 'dynamic2'},
      ]
      node.options = [...options]
      state.textContent = 'loadData: ' + target.label + ' loaded'
    }, 1000)
  }
  node.addEventListener('antdwc-change', event => {
    console.log('change', event.detail)
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** `loadData` appends children to the selected option after a delay. */
export const lazyCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'lazy',
  title: '动态加载选项',
  description: '`loadData` 在一秒后给选中的省追加两项，并重新赋值 `options` 触发刷新；不能与 `showSearch` 同时用。',
  code,
  render: () => {
    const state = stateLine('loadData: waiting')
    const options = lazyOptions()
    const cascader = create('antdwc-cascader', (node) => {
      node.options = options
      node.changeOnSelect = true
      node.loadData = (selectedOptions: CascaderOption[]) => {
        const target = selectedOptions[selectedOptions.length - 1]
        if (!target) return
        state.textContent = `loadData: ${target.label} loading`
        window.setTimeout(() => {
          target.children = [
            {label: `${target.label} Dynamic 1`, value: 'dynamic1'},
            {label: `${target.label} Dynamic 2`, value: 'dynamic2'},
          ]
          node.options = [...options]
          state.textContent = `loadData: ${target.label} loaded`
        }, 1000)
      }
    })
    return shell(cascader, state)
  },
}
