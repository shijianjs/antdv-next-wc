import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {codeOptions, fullField, shell, stateLine, valueText, type CascaderOption} from './shared'
import './cascader-demo.css'

const code = `const options = [{
  value: 'zhejiang', label: 'Zhejiang',
  children: [{value: 'hangzhou', label: 'Hangzhou',
    children: [{value: 'xihu', label: 'West Lake', code: 752100}]}],
}, {
  value: 'jiangsu', label: 'Jiangsu',
  children: [{value: 'nanjing', label: 'Nanjing',
    children: [{value: 'zhonghuamen', label: 'Zhong Hua Men', code: 453400}]}],
}]

const state = create('div', node => {
  node.className = 'cascader-demo-state'
  node.textContent = 'value: [zhejiang, hangzhou, xihu]'
})
const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.defaultValue = ['zhejiang', 'hangzhou', 'xihu']
  node.styles = {root: {width: '100%'}}
  node.className = 'cascader-demo-field'
  node.displayRender = (labels, selectedOptions) => h('span', {}, labels.map((label, index) => {
    const option = selectedOptions?.[index]
    if (index !== labels.length - 1) return h('span', {}, label + ' / ')
    return h('span', {}, [
      label,
      option?.code === undefined ? null : h('span', {}, [
        ' (',
        h('a', {onClick: event => { event.stopPropagation(); console.log('clicked', label, option) }}, option.code),
        ')',
      ]),
    ])
  }))
  node.optionRender = option => h('span', {}, option.label + ' (' + option.value + ')')
  node.addEventListener('antdwc-change', event => {
    state.textContent = 'value: ' + JSON.stringify(event.detail[0])
  })
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, state)
})`

/** Custom display and option renderers: last label gets a postcode link. */
export const customRenderCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'custom-render',
  title: '自定义已选项',
  description: '`displayRender` 用 VNode 拼出路径，末级附邮编链接；`optionRender` 在每列后面显示 value。',
  code,
  render: () => {
    const state = stateLine('value: [zhejiang, hangzhou, xihu]')
    const cascader = fullField(create('antdwc-cascader', (node) => {
      node.options = codeOptions
      node.defaultValue = ['zhejiang', 'hangzhou', 'xihu']
      node.styles = {root: {width: '100%'}} as never
      node.displayRender = (labels: string[], selectedOptions?: CascaderOption[]) => h('span', {}, labels.map((label, index) => {
        const option = selectedOptions?.[index] as CascaderOption | undefined
        if (index !== labels.length - 1) return h('span', {}, `${label} / `)
        return h('span', {}, [
          label,
          option?.code === undefined ? null : h('span', {}, [
            ' (',
            h('a', {
              onClick: (event: MouseEvent) => {
                event.stopPropagation()
              },
            }, String(option.code)),
            ')',
          ]),
        ])
      }))
      node.optionRender = (option: CascaderOption) => h('span', {}, `${option.label} (${option.value})`)
      node.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${valueText((event as CustomEvent).detail[0])}`
      })
    }))
    return shell(cascader, state)
  },
}
