import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  { key: '1', label: '1st menu item' },
  { key: '2', label: '2nd menu item' },
  { type: 'divider' },
  { key: '3', label: '3rd menu item', disabled: true },
]

return create('antdwc-dropdown', element => {
  element.menu = { items }
  element.append(create('antdwc-button', button => {
    button.textContent = 'Hover me'
  }))
})`

/** Divider and disabled menu item. */
export const itemDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'item',
  title: '菜单项',
  description: '普通项 + 分割线 + 禁用项，验证 disabled 与 divider 的渲染。',
  code,
  render: () =>
    create('antdwc-dropdown', (element) => {
      element.menu = {
        items: [
          {key: '1', label: '1st menu item'},
          {key: '2', label: '2nd menu item'},
          {type: 'divider'},
          {key: '3', label: '3rd menu item', disabled: true},
        ],
      }
      element.append(triggerButton('Hover me'))
    }),
}
