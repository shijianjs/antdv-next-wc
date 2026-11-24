import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { stateLine, textTrigger } from './shared'
import './dropdown-demo.css'

const code = `const state = create('div', element => {
  element.className = 'dropdown-demo-state'
})

const dropdown = create('antdwc-dropdown', element => {
  element.menu = {
    selectable: true,
    defaultSelectedKeys: ['3'],
    items: [
      { key: '1', label: '1st menu item' },
      { key: '2', label: '2nd menu item' },
      { type: 'divider' },
      { key: '3', label: '3rd menu item', disabled: true },
    ],
  }
  element.addEventListener('antdwc-menuClick', event => {
    state.textContent = 'selected: ' + event.detail.key
  })
  element.append(create('span', trigger => {
    trigger.className = 'dropdown-demo-trigger'
    trigger.textContent = 'Selectable menu ▾'
  }))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(dropdown, state)
})`

/** Selectable menu with a preselected, disabled item. */
export const selectableDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'selectable',
  title: '可选择菜单',
  description: 'menu.selectable=true，默认选中第 3 项且该项禁用；点击其它项更新状态。',
  code,
  render: () => {
    const state = stateLine()
    const dropdown = create('antdwc-dropdown', (element) => {
      element.menu = {
        selectable: true,
        defaultSelectedKeys: ['3'],
        items: [
          {key: '1', label: '1st menu item'},
          {key: '2', label: '2nd menu item'},
          {type: 'divider'},
          {key: '3', label: '3rd menu item', disabled: true},
        ],
      }
      element.addEventListener('antdwc-menuClick', (event) => {
        const info = (event as CustomEvent).detail as {key: string}
        state.textContent = `selected: ${info.key}`
      })
      element.append(textTrigger('Selectable menu ▾'))
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(dropdown, state)
    })
  },
}
