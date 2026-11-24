import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {
  actionButton, controls, glyph, menuShell, stateLine, toggle,
  type MenuItemModel, type MenuElement,
} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {key: '1', icon: glyph('▣'), label: 'Option 1'},
  {key: '2', icon: glyph('▤'), label: 'Option 2'},
  {key: '3', icon: glyph('◫'), label: 'Option 3'},
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: glyph('✉'),
    children: [
      {key: '5', label: 'Option 5'},
      {key: '6', label: 'Option 6'},
      {key: '7', label: 'Option 7'},
      {key: '8', label: 'Option 8'},
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: glyph('▦'),
    children: [
      {key: '9', label: 'Option 9'},
      {key: '10', label: 'Option 10'},
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          {key: '11', label: 'Option 11'},
          {key: '12', label: 'Option 12'},
        ],
      },
    ],
  },
]

const code = `const items = [
  { key: '1', icon: h('span', { className: 'menu-demo-glyph' }, '▣'), label: 'Option 1' },
  { key: '2', icon: h('span', { className: 'menu-demo-glyph' }, '▤'), label: 'Option 2' },
  { key: '3', icon: h('span', { className: 'menu-demo-glyph' }, '◫'), label: 'Option 3' },
  { key: 'sub1', label: 'Navigation One', icon: h('span', { className: 'menu-demo-glyph' }, '✉'), children: [
    { key: '5', label: 'Option 5' }, { key: '6', label: 'Option 6' },
    { key: '7', label: 'Option 7' }, { key: '8', label: 'Option 8' },
  ] },
  { key: 'sub2', label: 'Navigation Two', icon: h('span', { className: 'menu-demo-glyph' }, '▦'), children: [
    { key: '9', label: 'Option 9' }, { key: '10', label: 'Option 10' },
    { key: 'sub3', label: 'Submenu', children: [
      { key: '11', label: 'Option 11' }, { key: '12', label: 'Option 12' },
    ] },
  ] },
]

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'collapsed: false · tooltip: left' })
const menu = create('antdwc-menu', node => {
  node.mode = 'inline'
  node.theme = 'dark'
  node.items = items
  node.defaultSelectedKeys = ['1']
  node.defaultOpenKeys = ['sub1']
  node.inlineCollapsed = false
  node.tooltip = { placement: 'left' }
  node.styles = { root: { width: '256px' } }
})
const trigger = create('antdwc-button', node => {
  node.type = 'primary'
  node.textContent = 'Collapse'
  node.addEventListener('click', () => {
    menu.inlineCollapsed = !menu.inlineCollapsed
    menu.styles = { root: { width: menu.inlineCollapsed ? '80px' : '256px' } }
    node.textContent = menu.inlineCollapsed ? 'Expand' : 'Collapse'
    state.textContent = 'collapsed: ' + menu.inlineCollapsed + ' · tooltip: ' + (menu.tooltip ? 'left' : 'off')
  })
})
const tooltipSwitch = create('antdwc-switch', node => {
  node.checked = true
  node.checkedChildren = 'Tooltip On'
  node.unCheckedChildren = 'Tooltip Off'
  node.addEventListener('antdwc-update-checked', event => {
    node.checked = event.detail
    menu.tooltip = event.detail ? { placement: 'left' } : false
    state.textContent = 'collapsed: ' + menu.inlineCollapsed + ' · tooltip: ' + (event.detail ? 'left' : 'off')
  })
})

const bar = create('div', node => {
  node.className = 'menu-demo-controls'
  node.append(trigger, tooltipSwitch)
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(bar, menu, state)
})`

function applyTooltip(element: MenuElement, enabled: boolean): void {
  element.tooltip = enabled ? {placement: 'left'} : false
}

function status(element: MenuElement, enabled: boolean): string {
  return `collapsed: ${element.inlineCollapsed} · tooltip: ${enabled ? 'left' : 'off'}`
}

/** Inline collapsed menu with an optional left-side tooltip. */
export const tooltipMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'tooltip',
  title: '折叠时显示 Tooltip',
  description: '折叠状态下开启/关闭 `tooltip`，开关与折叠按钮同时更新状态行。',
  code,
  render: () => {
    const state = stateLine('collapsed: false · tooltip: left')
    const element = create('antdwc-menu', (node) => {
      node.mode = 'inline'
      node.theme = 'dark'
      node.items = items
      node.defaultSelectedKeys = ['1']
      node.defaultOpenKeys = ['sub1']
      node.inlineCollapsed = false
      applyTooltip(node, true)
      node.styles = {root: {width: '256px'}}
    })
    const trigger = actionButton('Collapse', () => {
      element.inlineCollapsed = !element.inlineCollapsed
      element.styles = {root: {width: element.inlineCollapsed ? '80px' : '256px'}}
      trigger.textContent = element.inlineCollapsed ? 'Expand' : 'Collapse'
      state.textContent = status(element, Boolean(element.tooltip))
    }, 'primary')
    const tooltipSwitch = toggle(true, 'Tooltip On', 'Tooltip Off')
    tooltipSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      tooltipSwitch.checked = enabled
      applyTooltip(element, enabled)
      state.textContent = status(element, enabled)
    })
    return menuShell(controls(trigger, tooltipSwitch), element, state)
  },
}
