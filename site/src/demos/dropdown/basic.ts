import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { basicItems, stateLine, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  { key: '1', label: '1st menu item' },
  { key: '2', label: '2nd menu item' },
  { key: '3', label: '3rd menu item' },
  { key: '4', label: '4th menu item', disabled: true },
  { type: 'divider' },
  { key: '5', label: 'danger menu item', danger: true },
]

const state = create('div', element => {
  element.className = 'dropdown-demo-state'
})

const dropdown = create('antdwc-dropdown', element => {
  element.menu = { items }
  element.placement = 'bottomLeft'
  element.addEventListener('antdwc-menuClick', event => {
    state.textContent = 'menuClick: ' + event.detail.key
  })
  element.append(create('antdwc-button', button => {
    button.textContent = 'Hover me'
  }))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(dropdown, state)
})`

/** Hover-triggered dropdown with disabled, divider and danger items. */
export const basicDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'basic',
  title: '基本使用',
  description: '悬停按钮展开菜单，menuClick 回传被点击项的 key；含禁用项、分割线与危险项。',
  code,
  render: () => {
    const state = stateLine()
    const dropdown = create('antdwc-dropdown', (element) => {
      element.menu = {items: basicItems}
      element.placement = 'bottomLeft'
      element.addEventListener('antdwc-menuClick', (event) => {
        const info = (event as CustomEvent).detail as {key: string}
        state.textContent = `menuClick: ${info.key}`
      })
      element.append(triggerButton('Hover me'))
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(dropdown, state)
    })
  },
}
