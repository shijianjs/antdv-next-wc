import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './tabs-demo.css'

const code = `const items = [
  {key: '1', label: 'Tab 1', content: 'Tab 1'},
  {key: '2', label: 'Tab 2', content: 'Tab 2', disabled: true},
  {key: '3', label: 'Tab 3', content: 'Tab 3'},
]

return create('antdwc-tabs', element => {
  element.defaultActiveKey = '1'
  element.items = items
})`

/** One disabled tab among three. */
export const disabledTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'disabled',
  title: '禁用',
  description: '`items[].disabled` 只禁用单个标签，仍可切到相邻的可用页签。',
  code,
  render: () => create('antdwc-tabs', (element) => {
    element.defaultActiveKey = '1'
    element.items = [
      {key: '1', label: 'Tab 1', content: 'Tab 1'},
      {key: '2', label: 'Tab 2', content: 'Tab 2', disabled: true},
      {key: '3', label: 'Tab 3', content: 'Tab 3'},
    ]
  }),
}
