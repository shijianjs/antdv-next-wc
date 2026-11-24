import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  {
    type: 'group',
    label: 'Custom Header',
    children: [
      { key: '1', label: 'Click me!' },
      { key: '2', label: 'Click me too' },
    ],
  },
  { type: 'divider' },
  { key: '3', label: 'Normal item' },
]

return create('antdwc-dropdown', element => {
  element.menu = { items }
  element.append(create('antdwc-button', button => {
    button.textContent = 'Hover me'
  }))
})`

/** Grouped menu items stand in for a custom popup shell. */
export const customDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'custom-dropdown',
  title: '自定义下拉菜单',
  description:
    '上游 popupRender 在浮层内插入标题与面板；WC 版不跨 VNode 边界，用 group 标签 “Custom Header” 表达同一区块。',
  code,
  render: () =>
    create('antdwc-dropdown', (element) => {
      element.menu = {
        items: [
          {
            type: 'group',
            label: 'Custom Header',
            children: [
              {key: '1', label: 'Click me!'},
              {key: '2', label: 'Click me too'},
            ],
          },
          {type: 'divider'},
          {key: '3', label: 'Normal item'},
        ],
      }
      element.append(triggerButton('Hover me'))
    }),
}
