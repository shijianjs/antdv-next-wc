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
    {label: 'Toy Fish', value: 'fish'}, {label: 'Toy Cards', value: 'cards'}, {label: 'Toy Bird', value: 'bird'},
  ]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'SHOW_CHILD: 3 leaves · parent: [bamboo]'
})
const first = create('antdwc-cascader', node => {
  node.options = options
  node.multiple = true
  node.maxTagCount = 'responsive'
  node.showCheckedStrategy = 'SHOW_CHILD'
  node.value = [['bamboo', 'little', 'fish'], ['bamboo', 'little', 'cards'], ['bamboo', 'little', 'bird']]
  node.className = 'cascader-demo-field'
  node.addEventListener('antdwc-change', event => {
    node.value = event.detail[0]
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})
const second = create('antdwc-cascader', node => {
  node.options = options
  node.multiple = true
  node.maxTagCount = 'responsive'
  node.value = [['bamboo']]
  node.className = 'cascader-demo-field'
  node.addEventListener('antdwc-change', event => {
    node.value = event.detail[0]
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(first, second, state)
})`

/** `showCheckedStrategy` decides whether leaves or parents are written back. */
export const showCheckedStrategyCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'showCheckedStrategy',
  title: '自定义回填方式',
  description: '第一例用 `SHOW_CHILD` 回填三个叶子路径，第二例默认回填父级 `[bamboo]`；两者都受控。',
  code,
  render: () => {
    const state = stateLine('SHOW_CHILD: 3 leaves · parent: [bamboo]')
    const first = fullField(create('antdwc-cascader', (node) => {
      node.options = multipleOptions
      node.multiple = true
      node.maxTagCount = 'responsive'
      node.showCheckedStrategy = 'SHOW_CHILD'
      node.value = [
        ['bamboo', 'little', 'fish'],
        ['bamboo', 'little', 'cards'],
        ['bamboo', 'little', 'bird'],
      ]
      node.addEventListener('antdwc-change', (event) => {
        const value = (event as CustomEvent).detail[0]
        node.value = value
        state.textContent = `value: ${valueText(value)}`
      })
    }))
    const second = fullField(create('antdwc-cascader', (node) => {
      node.options = multipleOptions
      node.multiple = true
      node.maxTagCount = 'responsive'
      node.value = [['bamboo']]
      node.addEventListener('antdwc-change', (event) => {
        node.value = (event as CustomEvent).detail[0]
      })
    }))
    return shell(first, second, state)
  },
}
