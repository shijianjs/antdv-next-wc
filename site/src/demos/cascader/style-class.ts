import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {provinceOptions, shell, stateLine} from './shared'
import './cascader-demo.css'

const classes = {root: 'cascader-demo-root'}
const stylesObject = {root: {width: '300px'}, prefix: {color: '#ccc'}, suffix: {color: '#ccc'}}

const code = `const options = [{
  value: 'meet-student', label: 'meet-student',
  children: [{value: 'hangzhou', label: 'Hangzhou',
    children: [{value: 'xihu', label: 'West Lake'}]}],
}, {
  value: 'jiangsu', label: 'Jiangsu',
  children: [{value: 'nanjing', label: 'Nanjing',
    children: [{value: 'zhonghuamen', label: 'Zhong Hua Men'}]}],
}]

const classes = {root: 'cascader-demo-root'}
const stylesObject = {
  root: {width: '300px'},
  prefix: {color: '#ccc'},
  suffix: {color: '#ccc'},
}
const stylesFn = info => {
  if (info.props.variant === 'filled') {
    return {
      root: {width: '300px'},
      prefix: {color: '#1890ff'},
      suffix: {color: '#1890ff'},
      popup: {listItem: {color: '#1890ff'}},
    }
  }
  return {root: {width: '300px'}}
}
const first = create('antdwc-cascader', node => {
  node.options = options
  node.classes = classes
  node.styles = stylesObject
  node.placeholder = 'Object styles'
  node.prefixContent = '⌂'
})
const second = create('antdwc-cascader', node => {
  node.options = options
  node.classes = classes
  node.styles = stylesFn
  node.variant = 'filled'
  node.placeholder = 'Function styles'
  node.prefixContent = '✓'
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(first, second, create('div', hint => {
    hint.className = 'cascader-demo-state'
    hint.textContent = 'root class · prefix/suffix object · function styles'
  }))
})`

/** Object and function forms of `classes` / `styles`. */
export const styleClassCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'style-class',
  title: '语义化样式',
  description: '共享 `classes.root`；第一例用对象 `styles` 把前后缀置灰，第二例用函数按 `variant` 切蓝并改 popup 列表项。',
  code,
  render: () => {
    const first = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.classes = classes as never
      node.styles = stylesObject as never
      node.placeholder = 'Object styles'
      node.prefixContent = '⌂'
    })
    const second = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.classes = classes as never
      node.styles = ((info: {props: {variant?: string}}) => {
        if (info.props.variant === 'filled') {
          return {
            root: {width: '300px'},
            prefix: {color: '#1890ff'},
            suffix: {color: '#1890ff'},
            popup: {listItem: {color: '#1890ff'}},
          }
        }
        return {root: {width: '300px'}}
      }) as never
      node.variant = 'filled'
      node.placeholder = 'Function styles'
      node.prefixContent = '✓'
    })
    return shell(first, second, stateLine('root class · prefix/suffix object · function styles'))
  },
}
