import {h} from 'vue'
import {create, slot} from '../../dom'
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

const glyph = text => create('span', node => {
  node.textContent = text
  node.style.color = '#1677ff'
})

const first = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.append(slot('suffix', glyph('☺')))
})
const second = create('antdwc-cascader', node => {
  node.options = options
  node.suffix = 'ab'
  node.placeholder = 'Please select'
})
const third = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.append(slot('expandIcon', glyph('☺')))
})
const fourth = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.expandIcon = 'ab'
})
const fifth = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.prefixContent = '☺'
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(first, second, third, fourth, fifth, create('div', hint => {
    hint.className = 'cascader-demo-hint'
    hint.textContent = 'suffix slot · suffix text · expandIcon slot · expandIcon text · prefixContent'
  }))
})`

/** Suffix / expand-icon / prefix variations. */
export const suffixCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'suffix',
  title: '前后缀',
  description: '`suffix`、`expandIcon` 演示原生 slot 与字符串两种写法；`prefixContent` 是宿主字段别名，仍以 VNode 传入。图标用 `☺` 占位。',
  code,
  render: () => {
    const glyph = (text: string) => create('span', (node) => {
      node.textContent = text
      node.style.color = '#1677ff'
    })
    const base = (node: {options?: unknown; placeholder?: unknown; suffix?: unknown; expandIcon?: unknown}) => {
      node.options = provinceOptions
      node.placeholder = 'Please select'
    }
    const first = create('antdwc-cascader', (node) => {
      base(node)
      node.append(slot('suffix', glyph('☺')))
    })
    const second = create('antdwc-cascader', (node) => {
      base(node)
      node.suffix = 'ab'
    })
    const third = create('antdwc-cascader', (node) => {
      base(node)
      node.append(slot('expandIcon', glyph('☺')))
    })
    const fourth = create('antdwc-cascader', (node) => {
      base(node)
      node.expandIcon = 'ab'
    })
    const fifth = create('antdwc-cascader', (node) => {
      base(node)
      node.prefixContent = h('span', {class: 'cascader-demo-glyph'}, '☺')
    })
    return shell(first, second, third, fourth, fifth, stateLine(
      'suffix slot · suffix text · expandIcon slot · expandIcon text · prefixContent',
    ))
  },
}
