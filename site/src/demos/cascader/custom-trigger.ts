import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {labelText, simpleOptions, shell, stateLine} from './shared'
import './cascader-demo.css'

/** The upstream demo stops at city level, so the trigger demo keeps two levels. */
const triggerOptions = simpleOptions.map((province) => ({
  ...province,
  children: province.children?.map((city) => ({value: city.value, label: city.label})),
}))

const code = `const options = [{
  value: 'zhejiang', label: 'Zhejiang',
  children: [{value: 'hangzhou', label: 'Hangzhou'}],
}, {
  value: 'jiangsu', label: 'Jiangsu',
  children: [{value: 'nanjing', label: 'Nanjing'}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'Unselect'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.addEventListener('antdwc-change', event => {
    state.textContent = event.detail[1]?.map(option => option.label).join(', ') || 'Unselect'
  })
  node.append(create('a', link => {
    link.className = 'cascader-demo-trigger'
    link.textContent = 'Change city'
  }))
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(state, cascader)
})`

/** Trigger and result are split: the native default slot renders the link. */
export const customTriggerCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'custom-trigger',
  title: '自定义触发',
  description: '原生默认插槽给 Cascader 一个链接作为触发器，选中结果单独显示；`detail[1]` 是 `selectedOptions`。',
  code,
  render: () => {
    const state = stateLine('Unselect')
    const cascader = create('antdwc-cascader', (node) => {
      node.options = triggerOptions
      node.addEventListener('antdwc-change', (event) => {
        const detail = (event as CustomEvent).detail as [unknown, {label?: string}[] | undefined]
        state.textContent = labelText(detail[1] as never)
      })
      node.append(create('a', (link) => {
        link.className = 'cascader-demo-trigger'
        link.textContent = 'Change city'
      }))
    })
    return shell(state, cascader)
  },
}
