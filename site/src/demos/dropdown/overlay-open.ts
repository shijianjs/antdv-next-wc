import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { stateLine, triggerButton } from './shared'
import './dropdown-demo.css'

const code = `const state = create('div', element => {
  element.className = 'dropdown-demo-state'
  element.textContent = 'open: false'
})

const items = [
  { key: '1', label: '1st menu item' },
  { key: '2', label: '2nd menu item' },
  { key: '3', label: '3rd menu item' },
  { key: '4', label: '4th menu item' },
]

const dropdown = create('antdwc-dropdown', element => {
  element.menu = { items }
  element.addEventListener('antdwc-openChange', event => {
    element.open = event.detail[0]
    state.textContent = 'open: ' + element.open
  })
  element.addEventListener('antdwc-menuClick', event => {
    if (event.detail.key === '3') element.open = false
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

/** Controlled open state, closed by the third item. */
export const overlayOpenDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'overlay-open',
  title: '菜单隐藏方式',
  description: '受控 open；openChange 回写，点击第三项强制关闭，其余项保持打开。',
  code,
  render: () => {
    const state = stateLine('open: false')
    const dropdown = create('antdwc-dropdown', (element) => {
      element.menu = {
        items: [
          {key: '1', label: '1st menu item'},
          {key: '2', label: '2nd menu item'},
          {key: '3', label: '3rd menu item'},
          {key: '4', label: '4th menu item'},
        ],
      }
      element.addEventListener('antdwc-openChange', (event) => {
        const detail = (event as CustomEvent).detail as [boolean, unknown]
        element.open = detail[0]
        state.textContent = `open: ${element.open}`
      })
      element.addEventListener('antdwc-menuClick', (event) => {
        const info = (event as CustomEvent).detail as {key: string}
        if (info.key === '3') element.open = false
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
