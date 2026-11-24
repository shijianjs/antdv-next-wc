import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, toggle, type MenuItemModel} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: glyph('✉'),
    children: [
      {key: '1', label: 'Option 1'},
      {key: '2', label: 'Option 2'},
      {key: '3', label: 'Option 3'},
      {key: '4', label: 'Option 4'},
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: glyph('▦'),
    children: [
      {key: '5', label: 'Option 5'},
      {key: '6', label: 'Option 6'},
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          {key: '7', label: 'Option 7'},
          {key: '8', label: 'Option 8'},
        ],
      },
    ],
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    icon: glyph('⚙'),
    children: [
      {key: '9', label: 'Option 9'},
      {key: '10', label: 'Option 10'},
      {key: '11', label: 'Option 11'},
      {key: '12', label: 'Option 12'},
    ],
  },
]

const code = `const items = [
  { key: 'sub1', label: 'Navigation One', icon: h('span', { className: 'menu-demo-glyph' }, '✉'), children: [
    { key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' },
    { key: '3', label: 'Option 3' }, { key: '4', label: 'Option 4' },
  ] },
  { key: 'sub2', label: 'Navigation Two', icon: h('span', { className: 'menu-demo-glyph' }, '▦'), children: [
    { key: '5', label: 'Option 5' }, { key: '6', label: 'Option 6' },
    { key: 'sub3', label: 'Submenu', children: [
      { key: '7', label: 'Option 7' }, { key: '8', label: 'Option 8' },
    ] },
  ] },
  { key: 'sub4', label: 'Navigation Three', icon: h('span', { className: 'menu-demo-glyph' }, '⚙'), children: [
    { key: '9', label: 'Option 9' }, { key: '10', label: 'Option 10' },
    { key: '11', label: 'Option 11' }, { key: '12', label: 'Option 12' },
  ] },
]

let theme = 'dark'
let current = '1'
const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'theme: dark · selected: 1' })
const menu = create('antdwc-menu', node => {
  node.theme = theme
  node.mode = 'inline'
  node.items = items
  node.selectedKeys = [current]
  node.defaultOpenKeys = ['sub1']
  node.styles = { root: { width: '256px' } }
})
const themeSwitch = create('antdwc-switch', node => {
  node.checked = true
  node.checkedChildren = 'Dark'
  node.unCheckedChildren = 'Light'
  node.addEventListener('antdwc-update-checked', event => {
    node.checked = event.detail
    theme = event.detail ? 'dark' : 'light'
    menu.theme = theme
    state.textContent = 'theme: ' + theme + ' · selected: ' + current
  })
})
menu.addEventListener('antdwc-click', event => {
  current = event.detail.key
  menu.selectedKeys = [current]
  state.textContent = 'theme: ' + theme + ' · selected: ' + current
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(themeSwitch, menu, state)
})`

/** Light/dark theme switch on an inline menu. */
export const themeMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'theme',
  title: '菜单主题',
  description: '`theme` 在 light/dark 间切换，选中项与展开分支保持，状态行记录当前主题与 key。',
  code,
  render: () => {
    let theme: 'dark' | 'light' = 'dark'
    let current = '1'
    const state = stateLine('theme: dark · selected: 1')
    const element = create('antdwc-menu', (node) => {
      node.theme = theme
      node.mode = 'inline'
      node.items = items
      node.selectedKeys = [current]
      node.defaultOpenKeys = ['sub1']
      node.styles = {root: {width: '256px'}}
    })
    const themeSwitch = toggle(true, 'Dark', 'Light')
    themeSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      themeSwitch.checked = enabled
      theme = enabled ? 'dark' : 'light'
      element.theme = theme
      state.textContent = `theme: ${theme} · selected: ${current}`
    })
    element.addEventListener('antdwc-click', (event) => {
      current = (event as CustomEvent).detail.key
      element.selectedKeys = [current]
      state.textContent = `theme: ${theme} · selected: ${current}`
    })
    return menuShell(themeSwitch, element, state)
  },
}
