import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menu, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const mail = () => glyph('✉')
const app = () => glyph('▦')
const setting = () => glyph('⚙')

const items: MenuItemModel[] = [
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: mail(),
    children: [
      {
        key: 'g1',
        type: 'group',
        label: 'Item 1',
        children: [
          {key: '1', label: 'Option 1'},
          {key: '2', label: 'Option 2'},
        ],
      },
      {
        key: 'g2',
        type: 'group',
        label: 'Item 2',
        children: [
          {key: '3', label: 'Option 3'},
          {key: '4', label: 'Option 4'},
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: app(),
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
  {type: 'divider'},
  {
    key: 'sub4',
    label: 'Navigation Three',
    icon: setting(),
    children: [
      {key: '9', label: 'Option 9'},
      {key: '10', label: 'Option 10'},
      {key: '11', label: 'Option 11'},
      {key: '12', label: 'Option 12'},
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      {key: '13', label: 'Option 13'},
      {key: '14', label: 'Option 14'},
    ],
  },
]

const code = `const mail = () => h('span', { className: 'menu-demo-glyph', style: { color: '#1677ff' } }, '✉')
const app = () => h('span', { className: 'menu-demo-glyph', style: { color: '#1677ff' } }, '▦')
const setting = () => h('span', { className: 'menu-demo-glyph', style: { color: '#1677ff' } }, '⚙')

const items = [
  { key: 'sub1', label: 'Navigation One', icon: mail(), children: [
    { key: 'g1', type: 'group', label: 'Item 1', children: [
      { key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' },
    ] },
    { key: 'g2', type: 'group', label: 'Item 2', children: [
      { key: '3', label: 'Option 3' }, { key: '4', label: 'Option 4' },
    ] },
  ] },
  { key: 'sub2', label: 'Navigation Two', icon: app(), children: [
    { key: '5', label: 'Option 5' }, { key: '6', label: 'Option 6' },
    { key: 'sub3', label: 'Submenu', children: [
      { key: '7', label: 'Option 7' }, { key: '8', label: 'Option 8' },
    ] },
  ] },
  { type: 'divider' },
  { key: 'sub4', label: 'Navigation Three', icon: setting(), children: [
    { key: '9', label: 'Option 9' }, { key: '10', label: 'Option 10' },
    { key: '11', label: 'Option 11' }, { key: '12', label: 'Option 12' },
  ] },
  { key: 'grp', type: 'group', label: 'Group', children: [
    { key: '13', label: 'Option 13' }, { key: '14', label: 'Option 14' },
  ] },
]

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'selected: 1 · open: sub1' })
const menu = create('antdwc-menu', node => {
  node.mode = 'inline'
  node.items = items
  node.selectedKeys = ['1']
  node.openKeys = ['sub1']
  node.styles = { root: { width: '256px' } }
})
menu.addEventListener('antdwc-click', event => {
  menu.selectedKeys = [event.detail.key]
  state.textContent = 'selected: ' + event.detail.key + ' · open: ' + menu.openKeys.join(',')
})
menu.addEventListener('antdwc-openChange', event => {
  menu.openKeys = event.detail
  state.textContent = 'selected: ' + menu.selectedKeys.join(',') + ' · open: ' + (event.detail.join(',') || 'none')
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(menu, state)
})`

/** Vertical menu whose submenus expand in place. */
export const inlineMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'inline',
  title: '内嵌菜单',
  description: '内嵌子菜单与分组，`openKeys` / `selectedKeys` 都受控，点击与展开事件同步回写状态。',
  code,
  render: () => {
    const state = stateLine('selected: 1 · open: sub1')
    const element = menu('256px', (node) => {
      node.mode = 'inline'
      node.items = items
      node.selectedKeys = ['1']
      node.openKeys = ['sub1']
    })
    element.addEventListener('antdwc-click', (event) => {
      const key = (event as CustomEvent).detail.key
      element.selectedKeys = [key]
      state.textContent = `selected: ${key} · open: ${element.openKeys?.join(',')}`
    })
    element.addEventListener('antdwc-openChange', (event) => {
      const keys = (event as CustomEvent).detail
      element.openKeys = keys
      state.textContent = `selected: ${element.selectedKeys?.join(',')} · open: ${keys.join(',') || 'none'}`
    })
    return menuShell(element, state)
  },
}
