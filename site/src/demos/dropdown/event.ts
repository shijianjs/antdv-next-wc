import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems, stateLine, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const state = create('div', element => {
  element.className = 'dropdown-demo-state'
})

const dropdown = create('antdwc-dropdown', element => {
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
  element.addEventListener('antdwc-openChange', event => {
    state.textContent = 'openChange: ' + event.detail[0]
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

/** menuClick / openChange event feedback. */
export const eventDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'event',
  title: '事件',
  description: 'menuClick 回传菜单项，openChange 回传 [nextOpen, info]；状态行显示最近一次事件。',
  code,
  render: () => {
    const state = stateLine()
    const dropdown = create('antdwc-dropdown', (element) => {
      element.menu = {items: placementItems}
      element.addEventListener('antdwc-menuClick', (event) => {
        const info = (event as CustomEvent).detail as {key: string}
        state.textContent = `menuClick: ${info.key}`
      })
      element.addEventListener('antdwc-openChange', (event) => {
        const detail = (event as CustomEvent).detail as [boolean, unknown]
        state.textContent = `openChange: ${detail[0]}`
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
