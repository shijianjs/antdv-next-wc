import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {
    key: 'sub1',
    icon: glyph('✉'),
    label: 'Navigation One',
    children: [
      {
        key: '1-1',
        type: 'group',
        label: 'Item 1',
        children: [
          {key: '1', label: 'Option 1'},
          {key: '2', label: 'Option 2'},
        ],
      },
      {
        key: '1-2',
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
    icon: glyph('▦'),
    label: 'Navigation Two',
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
    icon: glyph('⚙'),
    label: 'Navigation Three',
    children: [
      {key: '9', label: 'Option 9'},
      {key: '10', label: 'Option 10'},
      {key: '11', label: 'Option 11'},
      {key: '12', label: 'Option 12'},
    ],
  },
]

const code = `const items = [
  { key: 'sub1', icon: h('span', { className: 'menu-demo-glyph' }, '✉'), label: 'Navigation One', children: [
    { key: '1-1', type: 'group', label: 'Item 1', children: [
      { key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' },
    ] },
    { key: '1-2', type: 'group', label: 'Item 2', children: [
      { key: '3', label: 'Option 3' }, { key: '4', label: 'Option 4' },
    ] },
  ] },
  { key: 'sub2', icon: h('span', { className: 'menu-demo-glyph' }, '▦'), label: 'Navigation Two', children: [
    { key: '5', label: 'Option 5' }, { key: '6', label: 'Option 6' },
    { key: 'sub3', label: 'Submenu', children: [
      { key: '7', label: 'Option 7' }, { key: '8', label: 'Option 8' },
    ] },
  ] },
  { key: 'sub4', icon: h('span', { className: 'menu-demo-glyph' }, '⚙'), label: 'Navigation Three', children: [
    { key: '9', label: 'Option 9' }, { key: '10', label: 'Option 10' },
    { key: '11', label: 'Option 11' }, { key: '12', label: 'Option 12' },
  ] },
]

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'selected: none' })
const menu = create('antdwc-menu', node => {
  node.mode = 'vertical'
  node.items = items
  node.styles = { root: { width: '256px' } }
})
menu.addEventListener('antdwc-click', event => {
  state.textContent = 'selected: ' + event.detail.key
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(menu, state)
})`

/** Vertical menu whose submenus open as popups. */
export const verticalMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'vertical',
  title: '垂直菜单',
  description: '垂直模式子菜单以浮层弹出；点击任意项后状态行记录 key。',
  code,
  render: () => {
    const state = stateLine('selected: none')
    const element = create('antdwc-menu', (node) => {
      node.mode = 'vertical'
      node.items = items
      node.styles = {root: {width: '256px'}}
    })
    element.addEventListener('antdwc-click', (event) => {
      state.textContent = `selected: ${(event as CustomEvent).detail.key}`
    })
    return menuShell(element, state)
  },
}
