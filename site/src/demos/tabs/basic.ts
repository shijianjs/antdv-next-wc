import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = [
  {key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1'},
  {key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2'},
  {key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3'},
]

return create('antdwc-tabs', element => {
  element.items = items
})`

/** Three text tabs, first active. */
export const basicTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'basic',
  title: '基本',
  description: '`items` 是对象数组：`key` / `label` / `content`，默认选中第一项。',
  code,
  render: () => create('antdwc-tabs', (element) => {
    element.items = makeItems(3)
  }),
}
