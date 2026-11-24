import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './tree-select-demo.css'

const code = `const treeData = [{
  value: 'contributors',
  title: 'contributors',
  children: [
    {value: 'aojunhao123', title: 'aojunhao123'},
    {value: 'thinkasany', title: 'thinkasany'},
    {value: 'meet-student', title: 'meet-student'},
  ],
}]

const classes = {
  root: 'tree-select-demo-root',
  prefix: 'tree-select-demo-prefix',
  input: 'tree-select-demo-input',
  suffix: 'tree-select-demo-suffix',
  popup: {root: 'tree-select-demo-popup'},
}

const classesHint = create('div', element => {
  element.className = 'tree-select-demo-state'
  element.textContent = 'root · prefix · input · suffix · popup.root · popup.item'
})

const selector = create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.setAttribute('prefix', 'prefix')
  element.treeDefaultExpandAll = true
  element.showSearch = true
  element.allowClear = true
  element.placeholder = 'Please select'
  element.style.width = '300px'
  element.classes = classes
  element.open = true
})

return create('div', element => {
  element.className = 'tree-select-demo-semantic'
  element.append(selector, classesHint)
})`

/** Semantic slots with an open popup. */
export const semanticTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: '_semantic',
  title: '语义化结构',
  description:
    '`open` 常开，`classes` 标注 root / prefix / input / suffix / popup.root / popup.item；上游 single/multiple 切换改为固定单选，避免面板反复重建。',
  code,
  render: () => {
    const state = stateLine('root · prefix · input · suffix · popup.root · popup.item')
    const classes = {
      root: 'tree-select-demo-root',
      prefix: 'tree-select-demo-prefix',
      input: 'tree-select-demo-input',
      suffix: 'tree-select-demo-suffix',
      popup: {root: 'tree-select-demo-popup'},
    }
    const treeData = [{
      value: 'contributors',
      title: 'contributors',
      children: [
        {value: 'aojunhao123', title: 'aojunhao123'},
        {value: 'thinkasany', title: 'thinkasany'},
        {value: 'meet-student', title: 'meet-student'},
      ],
    }]
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = treeData
      element.setAttribute('prefix', 'prefix')
      element.treeDefaultExpandAll = true
      element.showSearch = true
      element.allowClear = true
      element.placeholder = 'Please select'
      element.style.width = '300px'
      element.classes = classes as never
      element.open = true
    })
    const frame = create('div', (element) => {
      element.className = 'tree-select-demo-semantic'
      element.append(select, state)
    })
    return frame
  },
}
