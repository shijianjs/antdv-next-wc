import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  {
    type: 'group',
    label: 'Group',
    children: [
      { key: '1', label: 'Option 1' },
      { key: '2', label: 'Option 2' },
    ],
  },
  {
    key: 'sub1',
    label: 'Submenu',
    children: [
      { key: '3', label: 'Option 3' },
      { key: '4', label: 'Option 4' },
      { key: '5', label: 'Option 5', disabled: true },
    ],
  },
  {
    key: 'sub2',
    label: 'Disabled submenu',
    disabled: true,
    children: [{ key: '6', label: 'Option 6' }],
  },
]

return create('antdwc-dropdown', element => {
  element.menu = { items }
  element.append(create('antdwc-button', button => {
    button.textContent = 'Hover me'
  }))
})`

/** Grouped items and nested submenus. */
export const subMenuDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'sub-menu',
  title: '分组菜单',
  description: 'group + 两级 submenu，含一个禁用子项与一个禁用子菜单。',
  code,
  render: () =>
    create('antdwc-dropdown', (element) => {
      element.menu = {
        items: [
          {
            type: 'group',
            label: 'Group',
            children: [
              {key: '1', label: 'Option 1'},
              {key: '2', label: 'Option 2'},
            ],
          },
          {
            key: 'sub1',
            label: 'Submenu',
            children: [
              {key: '3', label: 'Option 3'},
              {key: '4', label: 'Option 4'},
              {key: '5', label: 'Option 5', disabled: true},
            ],
          },
          {
            key: 'sub2',
            label: 'Disabled submenu',
            disabled: true,
            children: [{key: '6', label: 'Option 6'}],
          },
        ],
      }
      element.append(triggerButton('Hover me'))
    }),
}
