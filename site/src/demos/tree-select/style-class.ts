import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {basicTree} from './shared'
import './tree-select-demo.css'

const code = `const treeData = [{
  value: 'parent 1',
  title: 'parent 1',
  children: [{
    value: 'parent 1-0',
    title: 'parent 1-0',
    children: [
      {value: 'leaf1', title: 'leaf1'},
      {value: 'leaf2', title: 'leaf2'},
    ],
  }, {
    value: 'parent 1-1',
    title: 'parent 1-1',
    children: [{value: 'leaf3', title: 'leaf3'}],
  }],
}]

const classes = {root: 'tree-select-demo-root'}
const stylesObject = {
  root: {width: '300px', borderRadius: '6px'},
  suffix: {color: '#1890ff'},
  popup: {root: {border: '1px solid #1890ff'}},
}
const stylesFn = info => info.props.size === 'medium' ? {
  root: {width: '300px'},
  suffix: {color: '#722ed1'},
  popup: {item: {color: '#722ed1'}},
} : {}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    create('antdwc-tree-select', picker => {
      picker.treeData = treeData
      picker.classes = classes
      picker.styles = stylesObject
      picker.placeholder = 'Object'
    }),
    create('antdwc-tree-select', picker => {
      picker.treeData = treeData
      picker.classes = classes
      picker.styles = stylesFn
      picker.size = 'medium'
      picker.placeholder = 'Function'
    }),
  )
})`

/** Semantic classes/styles as object and callback. */
export const styleClassTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description:
    '`classes.root` 留下语义类名；`styles.root` 设宽度和圆角、`styles.suffix` 改后缀颜色、`styles.popup.root` 给浮层加边框；函数样式在 `size=medium` 时换紫色。',
  code,
  render: () => {
    const classes = {root: 'tree-select-demo-root'}
    const stylesObject = {
      root: {width: '300px', borderRadius: '6px'},
      suffix: {color: '#1890ff'},
      popup: {root: {border: '1px solid #1890ff'}},
    }
    const stylesFn = ((info: {props: {size?: string}}) => (
      info.props.size === 'medium'
        ? {
            suffix: {color: '#722ed1'},
          }
        : {}
    )) as never
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        create('antdwc-tree-select', (picker) => {
          picker.treeData = basicTree
          picker.classes = classes
          picker.styles = stylesObject
          picker.placeholder = 'Object'
        }),
        create('antdwc-tree-select', (picker) => {
          picker.treeData = basicTree
          picker.classes = classes
          picker.styles = stylesFn
          picker.size = 'medium'
          picker.placeholder = 'Function'
        }),
      )
    })
  },
}
