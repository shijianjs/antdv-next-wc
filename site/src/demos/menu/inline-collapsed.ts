import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, glyph, menuShell, stateLine, type MenuItemModel} from './shared'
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

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'collapsed: false' })
const menu = create('antdwc-menu', node => {
  node.mode = 'inline'
  node.theme = 'dark'
  node.items = items
  node.defaultSelectedKeys = ['1']
  node.defaultOpenKeys = ['sub1']
  node.inlineCollapsed = false
  node.styles = { root: { width: '256px' } }
})
const trigger = create('antdwc-button', node => {
  node.type = 'primary'
  node.textContent = 'Collapse'
  node.addEventListener('click', () => {
    menu.inlineCollapsed = !menu.inlineCollapsed
    menu.styles = { root: { width: menu.inlineCollapsed ? '80px' : '256px' } }
    node.textContent = menu.inlineCollapsed ? 'Expand' : 'Collapse'
    state.textContent = 'collapsed: ' + menu.inlineCollapsed
  })
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(trigger, menu, state)
})`

/** Inline menu that collapses to icons, with a dark theme. */
export const inlineCollapsedMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'inline-collapsed',
  title: '缩起内嵌菜单',
  description: '`inlineCollapsed` 切换图标态；按钮文案与状态行跟随折叠状态。',
  code,
  render: () => {
    const state = stateLine('collapsed: false')
    const element = create('antdwc-menu', (node) => {
      node.mode = 'inline'
      node.theme = 'dark'
      node.items = items
      node.defaultSelectedKeys = ['1']
      node.defaultOpenKeys = ['sub1']
      node.inlineCollapsed = false
      node.styles = {root: {width: '256px'}}
    })
    const trigger = actionButton('Collapse', () => {
      element.inlineCollapsed = !element.inlineCollapsed
      element.styles = {root: {width: element.inlineCollapsed ? '80px' : '256px'}}
      trigger.textContent = element.inlineCollapsed ? 'Expand' : 'Collapse'
      state.textContent = `collapsed: ${element.inlineCollapsed}`
    }, 'primary')
    return menuShell(trigger, element, state)
  },
}
