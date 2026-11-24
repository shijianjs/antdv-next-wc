import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  { key: '1', label: 'Cut', extra: '⌘X' },
  { key: '2', label: 'Copy', extra: '⌘C' },
  { key: '3', label: 'Paste', extra: '⌘V' },
  { type: 'divider' },
  { key: '4', label: 'Select all', extra: '⌘A' },
]

return create('antdwc-dropdown', element => {
  element.menu = { items }
  element.append(create('antdwc-button', button => {
    button.textContent = 'Hover me'
  }))
})`

/** Menu items with right-aligned extras. */
export const extraDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'extra',
  title: '菜单项额外内容',
  description: 'item.extra 在菜单项右侧显示快捷键；WC 版不带图标，只保留文本与快捷键。',
  code,
  render: () =>
    create('antdwc-dropdown', (element) => {
      element.menu = {
        items: [
          {key: '1', label: 'Cut', extra: '⌘X'},
          {key: '2', label: 'Copy', extra: '⌘C'},
          {key: '3', label: 'Paste', extra: '⌘V'},
          {type: 'divider'},
          {key: '4', label: 'Select all', extra: '⌘A'},
        ],
      }
      element.append(triggerButton('Hover me'))
    }),
}
