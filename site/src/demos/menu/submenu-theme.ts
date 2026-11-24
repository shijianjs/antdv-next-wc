import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, toggle, type MenuItemModel} from './shared'
import './menu-demo.css'

function submenuItems(theme: 'dark' | 'light'): MenuItemModel[] {
  return [
    {
      key: 'sub1',
      icon: glyph('✉'),
      label: 'Navigation One',
      theme,
      children: [
        {key: '1', label: 'Option 1'},
        {key: '2', label: 'Option 2'},
        {key: '3', label: 'Option 3'},
      ],
    },
    {key: '5', label: 'Option 5'},
    {key: '6', label: 'Option 6'},
  ]
}

const code = `function makeItems(theme) {
  return [
    { key: 'sub1', icon: h('span', { className: 'menu-demo-glyph' }, '✉'), label: 'Navigation One', theme, children: [
      { key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' }, { key: '3', label: 'Option 3' },
    ] },
    { key: '5', label: 'Option 5' },
    { key: '6', label: 'Option 6' },
  ]
}

let theme = 'light'
let current = '1'
const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'submenu: light · selected: 1' })
const menu = create('antdwc-menu', node => {
  node.theme = 'dark'
  node.mode = 'vertical'
  node.openKeys = ['sub1']
  node.selectedKeys = [current]
  node.items = makeItems(theme)
  node.styles = { root: { width: '256px' } }
})
const themeSwitch = create('antdwc-switch', node => {
  node.checked = false
  node.checkedChildren = 'Dark'
  node.unCheckedChildren = 'Light'
  node.addEventListener('antdwc-update-checked', event => {
    node.checked = event.detail
    theme = event.detail ? 'dark' : 'light'
    menu.items = makeItems(theme)
    state.textContent = 'submenu: ' + theme + ' · selected: ' + current
  })
})
menu.addEventListener('antdwc-click', event => {
  current = event.detail.key
  menu.selectedKeys = [current]
  state.textContent = 'submenu: ' + theme + ' · selected: ' + current
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(themeSwitch, menu, state)
})`

/** The root menu stays dark while one submenu switches its own theme. */
export const submenuThemeMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'submenu-theme',
  title: '子菜单主题',
  description: '根菜单固定 dark，`sub1.theme` 跟随开关切换；浮层展开时能看到子菜单主题变化。',
  code,
  render: () => {
    let theme: 'dark' | 'light' = 'light'
    let current = '1'
    const state = stateLine('submenu: light · selected: 1')
    const element = create('antdwc-menu', (node) => {
      node.theme = 'dark'
      node.mode = 'vertical'
      node.openKeys = ['sub1']
      node.selectedKeys = [current]
      node.items = submenuItems(theme)
      node.styles = {root: {width: '256px'}}
    })
    const themeSwitch = toggle(false, 'Dark', 'Light')
    themeSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      themeSwitch.checked = enabled
      theme = enabled ? 'dark' : 'light'
      element.items = submenuItems(theme)
      state.textContent = `submenu: ${theme} · selected: ${current}`
    })
    element.addEventListener('antdwc-click', (event) => {
      current = (event as CustomEvent).detail.key
      element.selectedKeys = [current]
      state.textContent = `submenu: ${theme} · selected: ${current}`
    })
    return menuShell(themeSwitch, element, state)
  },
}
