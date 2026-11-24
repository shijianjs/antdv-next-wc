import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {semanticOptions, stateLine} from './shared'
import './cascader-demo.css'

const classes = {
  root: 'cascader-semantic-root',
  prefix: 'cascader-semantic-prefix',
  content: 'cascader-semantic-content',
  placeholder: 'cascader-semantic-placeholder',
  clear: 'cascader-semantic-clear',
  input: 'cascader-semantic-input',
  suffix: 'cascader-semantic-suffix',
  item: 'cascader-semantic-item',
  itemContent: 'cascader-semantic-item-content',
  itemRemove: 'cascader-semantic-item-remove',
  popup: {
    root: 'cascader-semantic-popup',
    list: 'cascader-semantic-popup-list',
    listItem: 'cascader-semantic-popup-list-item',
  },
}

const styles = {
  root: {border: '1px solid #d6e4ff', borderRadius: '8px', width: '100%'},
  prefix: {color: '#1677ff'},
  content: {fontWeight: 500},
  placeholder: {color: '#fa8c16'},
  clear: {color: '#f5222d'},
  input: {caretColor: '#722ed1'},
  suffix: {color: '#13c2c2'},
  item: {background: '#fff7e6'},
  itemContent: {color: '#d46b08'},
  itemRemove: {color: '#cf1322'},
  popup: {
    root: {border: '1px solid #b7eb8f'},
    list: {background: '#f6ffed'},
    listItem: {color: '#389e0d'},
  },
}

const code = `const options = [{
  value: 'contributors', label: 'contributors',
  children: [
    {value: 'aojunhao123', label: 'aojunhao123'},
    {value: 'thinkasany', label: 'thinkasany'},
    {value: 'meet-student', label: 'meet-student'},
  ],
}]

const mode = create('antdwc-segmented')
mode.options = ['single', 'multiple']
mode.value = 'single'

const classes = {
  root: 'cascader-semantic-root',
  prefix: 'cascader-semantic-prefix',
  content: 'cascader-semantic-content',
  placeholder: 'cascader-semantic-placeholder',
  clear: 'cascader-semantic-clear',
  input: 'cascader-semantic-input',
  suffix: 'cascader-semantic-suffix',
  item: 'cascader-semantic-item',
  itemContent: 'cascader-semantic-item-content',
  itemRemove: 'cascader-semantic-item-remove',
  popup: {root: 'cascader-semantic-popup', list: 'cascader-semantic-popup-list', listItem: 'cascader-semantic-popup-list-item'},
}
const styles = {
  root: {border: '1px solid #d6e4ff', borderRadius: '8px', width: '100%'},
  prefix: {color: '#1677ff'},
  content: {fontWeight: 500},
  placeholder: {color: '#fa8c16'},
  clear: {color: '#f5222d'},
  input: {caretColor: '#722ed1'},
  suffix: {color: '#13c2c2'},
  item: {background: '#fff7e6'},
  itemContent: {color: '#d46b08'},
  itemRemove: {color: '#cf1322'},
  popup: {root: {border: '1px solid #b7eb8f'}, list: {background: '#f6ffed'}, listItem: {color: '#389e0d'}},
}

const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.prefixContent = 'prefix'
  node.placeholder = 'Please select'
  node.open = true
  node.classes = classes
  node.styles = styles
  node.value = ['contributors', 'thinkasany']
  node.className = 'cascader-demo-full'
})
mode.addEventListener('antdwc-update-value', event => {
  mode.value = event.detail
  if (event.detail === 'multiple') {
    cascader.multiple = true
    cascader.value = [['contributors', 'aojunhao123']]
  } else {
    cascader.multiple = false
    cascader.value = ['contributors', 'thinkasany']
  }
})

return create('div', node => {
  node.className = 'cascader-demo-semantic'
  node.append(mode, cascader, create('div', hint => {
    hint.className = 'cascader-demo-state'
    hint.textContent = 'root · prefix · content · placeholder · clear · input · suffix · item · itemContent · itemRemove · popup.root/list/listItem'
  }))
})`

/** Semantic classes / styles with an always-open popup and a multiple mode toggle. */
export const semanticCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: '_semantic',
  title: '语义化结构',
  description: '单/多选切换；`open` 常开，`classes` 标注 root、prefix、content、placeholder、clear、input、suffix、item 与 popup 三层。',
  code,
  render: () => {
    const mode = create('antdwc-segmented', (node) => {
      node.options = ['single', 'multiple']
      node.value = 'single'
    })
    const cascader = create('antdwc-cascader', (node) => {
      node.options = semanticOptions
      node.prefixContent = 'prefix'
      node.placeholder = 'Please select'
      node.open = true
      node.classes = classes as never
      node.styles = styles as never
      node.value = ['contributors', 'thinkasany']
      node.className = 'cascader-demo-full'
    })
    mode.addEventListener('antdwc-update-value', (event) => {
      const value = (event as CustomEvent).detail as 'single' | 'multiple'
      mode.value = value
      if (value === 'multiple') {
        cascader.multiple = true
        cascader.value = [['contributors', 'aojunhao123']]
      } else {
        cascader.multiple = false
        cascader.value = ['contributors', 'thinkasany']
      }
    })
    return create('div', (node) => {
      node.className = 'cascader-demo-semantic'
      node.append(mode, cascader, stateLine(
        'root · prefix · content · placeholder · clear · input · suffix · item · itemContent · itemRemove · popup.root/list/listItem',
      ))
    })
  },
}
