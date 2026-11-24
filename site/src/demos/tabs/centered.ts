import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = Array.from({length: 3}, (_, index) => {
  const id = String(index + 1)
  return {key: id, label: 'Tab ' + id, content: 'Content of Tab Pane ' + id}
})

return create('antdwc-tabs', element => {
  element.centered = true
  element.items = items
})`

/** Centered tab labels. */
export const centeredTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'centered',
  title: '居中',
  description: '`centered` 让标签栏在整行内居中，页签本身宽度不变。',
  code,
  render: () => create('antdwc-tabs', (element) => {
    element.centered = true
    element.items = makeItems(3)
  }),
}
