import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems, stateLine, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const state = create('div', element => {
  element.className = 'dropdown-demo-state'
  element.textContent = 'trigger: click'
})

const dropdown = create('antdwc-dropdown', element => {
  element.trigger = ['click']
  element.menu = {
    items: [
      { key: '1', label: '1st menu item' },
      { key: '2', label: '2nd menu item' },
      { key: '3', label: '3rd menu item' },
    ],
  }
  element.addEventListener('antdwc-menuClick', event => {
    state.textContent = 'menuClick: ' + event.detail.key
  })
  element.append(create('antdwc-button', button => {
    button.textContent = 'Click me'
  }))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(dropdown, state)
})`

/** Click-triggered dropdown. */
export const triggerDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'trigger',
  title: '触发方式',
  description: 'trigger=[click]，点击按钮展开菜单；默认 hover 改为显式点击。',
  code,
  render: () => {
    const state = stateLine('trigger: click')
    const dropdown = create('antdwc-dropdown', (element) => {
      element.trigger = ['click']
      element.menu = {items: placementItems}
      element.addEventListener('antdwc-menuClick', (event) => {
        const info = (event as CustomEvent).detail as {key: string}
        state.textContent = `menuClick: ${info.key}`
      })
      element.append(triggerButton('Click me'))
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(dropdown, state)
    })
  },
}
