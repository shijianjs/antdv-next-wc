import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {fullField, multipleOptions, shell, stateLine, valueText} from './shared'
import './cascader-demo.css'

const code = `const options = [{
  label: 'Light', value: 'light',
  children: Array.from({length: 20}, (_, index) => ({label: 'Number ' + index, value: index})),
}, {
  label: 'Bamboo', value: 'bamboo',
  children: [{label: 'Little', value: 'little', children: [
    {label: 'Toy Fish', value: 'fish', disableCheckbox: true},
    {label: 'Toy Cards', value: 'cards'},
    {label: 'Toy Bird', value: 'bird'},
  ]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'value: []'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.multiple = true
  node.maxTagCount = 'responsive'
  node.className = 'cascader-demo-field'
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Multi-select with responsive tag overflow and one disabled checkbox. */
export const multipleCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'multiple',
  title: '多选',
  description: '`multiple` + `maxTagCount="responsive"`；`Toy Fish` 的 `disableCheckbox` 让复选框单独禁用。',
  code,
  render: () => {
    const state = stateLine('value: []')
    const cascader = fullField(create('antdwc-cascader', (node) => {
      node.options = multipleOptions
      node.multiple = true
      node.maxTagCount = 'responsive'
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    }))
    return shell(cascader, state)
  },
}
