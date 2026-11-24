import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const mail = () => glyph('✉')
const app = () => glyph('▦')
const setting = () => glyph('⚙')

const items: MenuItemModel[] = [
  {key: 'mail', label: 'Navigation One', icon: mail()},
  {key: 'app', label: 'Navigation Two', icon: app(), disabled: true},
  {
    key: 'SubMenu',
    label: 'Navigation Three - Submenu',
    icon: setting(),
    children: [
      {
        key: 'g1',
        type: 'group',
        label: 'Item 1',
        children: [
          {key: 'setting:1', label: 'Option 1'},
          {key: 'setting:2', label: 'Option 2'},
        ],
      },
      {
        key: 'g2',
        type: 'group',
        label: 'Item 2',
        children: [
          {key: 'setting:3', label: 'Option 3'},
          {key: 'setting:4', label: 'Option 4'},
        ],
      },
    ],
  },
  {
    key: 'alipay',
    label: h('a', {href: 'https://ant.design', target: '_blank', rel: 'noopener noreferrer'}, 'Navigation Four - Link'),
  },
]

const code = `const mail = () => h('span', { className: 'menu-demo-glyph', style: { color: '#1677ff' } }, '✉')
const app = () => h('span', { className: 'menu-demo-glyph', style: { color: '#1677ff' } }, '▦')
const setting = () => h('span', { className: 'menu-demo-glyph', style: { color: '#1677ff' } }, '⚙')

const items = [
  { key: 'mail', label: 'Navigation One', icon: mail() },
  { key: 'app', label: 'Navigation Two', icon: app(), disabled: true },
  {
    key: 'SubMenu',
    label: 'Navigation Three - Submenu',
    icon: setting(),
    children: [
      { key: 'g1', type: 'group', label: 'Item 1', children: [
        { key: 'setting:1', label: 'Option 1' },
        { key: 'setting:2', label: 'Option 2' },
      ] },
      { key: 'g2', type: 'group', label: 'Item 2', children: [
        { key: 'setting:3', label: 'Option 3' },
        { key: 'setting:4', label: 'Option 4' },
      ] },
    ],
  },
  {
    key: 'alipay',
    label: h('a', { href: 'https://ant.design', target: '_blank', rel: 'noopener noreferrer' }, 'Navigation Four - Link'),
  },
]

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'selected: mail' })
const menu = create('antdwc-menu', node => {
  node.mode = 'horizontal'
  node.items = items
  node.selectedKeys = ['mail']
})
menu.addEventListener('antdwc-click', event => {
  const key = event.detail.key
  menu.selectedKeys = [key]
  state.textContent = 'selected: ' + key
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(menu, state)
})`

/** Horizontal top navigation, including a disabled item and a submenu. */
export const horizontalMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'horizontal',
  title: '水平菜单',
  description: '横向顶部导航：禁用项、分组子菜单与外部链接；点击后同步 `selectedKeys` 与状态行。',
  code,
  render: () => {
    const state = stateLine('selected: mail')
    const element = create('antdwc-menu', (node) => {
      node.mode = 'horizontal'
      node.items = items
      node.selectedKeys = ['mail']
    })
    element.addEventListener('antdwc-click', (event) => {
      const key = (event as CustomEvent).detail.key
      element.selectedKeys = [key]
      state.textContent = `selected: ${key}`
    })
    return menuShell(element, state)
  },
}
