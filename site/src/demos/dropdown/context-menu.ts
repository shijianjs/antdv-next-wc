import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { stateLine } from './shared'
import './dropdown-demo.css'

const code = `const state = create('div', element => {
  element.className = 'dropdown-demo-state'
})

const dropdown = create('antdwc-dropdown', element => {
  element.trigger = ['contextMenu']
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
  element.append(create('div', area => {
    area.className = 'dropdown-demo-context'
    area.textContent = 'Right click on this area'
  }))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(dropdown, state)
})`

/** Context-menu triggered dropdown. */
export const contextMenuDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'context-menu',
  title: '右键菜单',
  description: 'trigger=[contextMenu]，在虚线区域内右键展开菜单；menuClick 同步状态。',
  code,
  render: () => {
    const state = stateLine()
    const dropdown = create('antdwc-dropdown', (element) => {
      element.trigger = ['contextMenu']
      element.menu = {
        items: [
          {key: '1', label: '1st menu item'},
          {key: '2', label: '2nd menu item'},
          {key: '3', label: '3rd menu item'},
        ],
      }
      element.addEventListener('antdwc-menuClick', (event) => {
        const info = (event as CustomEvent).detail as {key: string}
        state.textContent = `menuClick: ${info.key}`
      })
      const area = create('div', (node) => {
        node.className = 'dropdown-demo-context'
        node.textContent = 'Right click on this area'
      })
      element.append(area)
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(dropdown, state)
    })
  },
}
