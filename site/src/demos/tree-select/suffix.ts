import {create, slot} from '../../dom'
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
      {value: 'leaf1', title: 'my leaf'},
      {value: 'leaf2', title: 'your leaf'},
    ],
  }, {
    value: 'parent 1-1',
    title: 'parent 1-1',
    children: [{value: 'sss', title: 'sss'}],
  }],
}]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'stretch'
  element.append(
    create('antdwc-tree-select', picker => {
      picker.treeData = treeData
      picker.showSearch = true
      picker.allowClear = true
      picker.treeDefaultExpandAll = true
      picker.placeholder = 'Please select'
      picker.style.width = '100%'
      picker.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
      picker.append(slot('suffix', '☺'))
    }),
    create('antdwc-tree-select', picker => {
      picker.treeData = treeData
      picker.showSearch = true
      picker.allowClear = true
      picker.treeDefaultExpandAll = true
      picker.setAttribute('prefix', 'Prefix')
      picker.placeholder = 'Please select'
      picker.style.width = '100%'
      picker.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
    }),
  )
})`

/** Custom suffix and prefix. */
export const suffixTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'suffix',
  title: '前后缀',
  description:
    '第一条用 `suffix` slot 放字符图标，第二条用 `prefix="Prefix"`；上游 `SmileOutlined` 用 `☺` 代替。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'middle'
    element.align = 'stretch'
    element.append(
      create('antdwc-tree-select', (picker) => {
        picker.treeData = basicTree
        picker.showSearch = true
        picker.allowClear = true
        picker.treeDefaultExpandAll = true
        picker.placeholder = 'Please select'
        picker.style.width = '100%'
        picker.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
        picker.append(slot('suffix', '☺'))
      }),
      create('antdwc-tree-select', (picker) => {
        picker.treeData = basicTree
        picker.showSearch = true
        picker.allowClear = true
        picker.treeDefaultExpandAll = true
        picker.setAttribute('prefix', 'Prefix')
        picker.placeholder = 'Please select'
        picker.style.width = '100%'
        picker.styles = {popup: {root: {maxHeight: '400px', overflow: 'auto'}}}
      }),
    )
  }),
}
