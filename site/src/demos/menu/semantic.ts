import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const baseItems: MenuItemModel[] = [
  {label: 'Navigation One', key: 'mail', icon: glyph('✉')},
  {
    key: 'SubMenu',
    label: 'Navigation Two',
    icon: glyph('▦'),
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          {key: '1', label: 'Option 1', icon: glyph('✉')},
          {key: '2', label: 'Option 2'},
        ],
      },
    ],
  },
]

const groupItem: MenuItemModel[] = [
  {
    key: 'grp',
    label: 'Navigation Three',
    type: 'group',
    children: [
      {key: '3', label: 'Option 3'},
      {key: '4', label: 'Option 4'},
    ],
  },
]

const classes = {
  root: 'menu-semantic-root',
  item: 'menu-semantic-item',
  itemIcon: 'menu-semantic-item-icon',
  itemContent: 'menu-semantic-item-content',
  itemTitle: 'menu-semantic-item-title',
  list: 'menu-semantic-list',
  subMenu: {
    item: 'menu-semantic-sub-item',
    itemTitle: 'menu-semantic-sub-title',
    list: 'menu-semantic-sub-list',
    itemContent: 'menu-semantic-sub-content',
    itemIcon: 'menu-semantic-sub-icon',
  },
  popup: {root: 'menu-semantic-popup'},
}

const styles = {
  root: {border: '2px solid #1677ff', borderRadius: 8, padding: '8px', background: '#fff'},
  item: {color: '#1677ff'},
  itemIcon: {color: '#fa541c'},
  itemContent: {fontWeight: 500},
  itemTitle: {fontWeight: 600},
  list: {backgroundColor: 'rgba(22,119,255,0.04)'},
  subMenu: {
    item: {color: '#722ed1'},
    itemTitle: {color: '#722ed1'},
    list: {backgroundColor: '#f6ffed'},
    itemContent: {color: '#389e0d'},
    itemIcon: {color: '#389e0d'},
  },
  popup: {root: {zIndex: 1, backgroundColor: '#fff'}},
}

const code = `const baseItems = [
  { label: 'Navigation One', key: 'mail', icon: h('span', { className: 'menu-demo-glyph' }, '✉') },
  { key: 'SubMenu', label: 'Navigation Two', icon: h('span', { className: 'menu-demo-glyph' }, '▦'), children: [
    { key: 'g1', label: 'Item 1', type: 'group', children: [
      { key: '1', label: 'Option 1', icon: h('span', { className: 'menu-demo-glyph' }, '✉') },
      { key: '2', label: 'Option 2' },
    ] },
  ] },
]
const groupItem = [
  { key: 'grp', label: 'Navigation Three', type: 'group', children: [
    { key: '3', label: 'Option 3' }, { key: '4', label: 'Option 4' },
  ] },
]

const classes = {
  root: 'menu-semantic-root', item: 'menu-semantic-item',
  itemIcon: 'menu-semantic-item-icon', itemContent: 'menu-semantic-item-content',
  itemTitle: 'menu-semantic-item-title', list: 'menu-semantic-list',
  subMenu: {
    item: 'menu-semantic-sub-item', itemTitle: 'menu-semantic-sub-title',
    list: 'menu-semantic-sub-list', itemContent: 'menu-semantic-sub-content',
    itemIcon: 'menu-semantic-sub-icon',
  },
  popup: { root: 'menu-semantic-popup' },
}
const styles = {
  root: { border: '2px solid #1677ff', borderRadius: 8, padding: '8px', background: '#fff' },
  item: { color: '#1677ff' }, itemIcon: { color: '#fa541c' },
  itemContent: { fontWeight: 500 }, itemTitle: { fontWeight: 600 },
  list: { backgroundColor: 'rgba(22,119,255,0.04)' },
  subMenu: {
    item: { color: '#722ed1' }, itemTitle: { color: '#722ed1' },
    list: { backgroundColor: '#f6ffed' }, itemContent: { color: '#389e0d' }, itemIcon: { color: '#389e0d' },
  },
  popup: { root: { zIndex: 1, backgroundColor: '#fff' } },
}

let mode = 'horizontal'
let current = 'mail'
const state = create('div', node => {
  node.className = 'menu-demo-state'
  node.textContent = 'mode: horizontal · root / item / list / subMenu / popup'
})
const frame = create('div', node => { node.className = 'menu-demo-semantic-frame' })
const segmented = create('antdwc-segmented', node => {
  node.options = ['horizontal', 'vertical', 'inline']
  node.value = mode
  node.addEventListener('antdwc-update-value', event => {
    mode = event.detail
    node.value = mode
    applyMode()
  })
})
const menu = create('antdwc-menu', node => {
  node.items = baseItems
  node.mode = mode
  node.selectedKeys = [current]
  node.openKeys = ['SubMenu']
  node.classes = classes
  node.styles = styles
  node.addEventListener('antdwc-click', event => {
    current = event.detail.key
    menu.selectedKeys = [current]
    state.textContent = 'mode: ' + mode + ' · selected: ' + current
  })
})

function applyMode() {
  menu.mode = mode
  menu.items = mode === 'horizontal' ? baseItems : [...baseItems, ...groupItem]
  menu.styles = { ...styles, root: { ...styles.root, width: mode === 'horizontal' ? '480px' : '230px' } }
  menu.openKeys = ['SubMenu']
  state.textContent = 'mode: ' + mode + ' · selected: ' + current
}
applyMode()

frame.append(segmented, menu)

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(frame, state)
})`

function semanticStyles(mode: 'horizontal' | 'vertical' | 'inline') {
  return {...styles, root: {...styles.root, width: mode === 'horizontal' ? '480px' : '230px'}}
}

/** Semantic slots across horizontal, vertical and inline modes. */
export const semanticMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: '_semantic',
  title: '语义化结构',
  description: '`classes` / `styles` 覆盖 root、item、icon、content、title、list、subMenu 与 popup；Segmented 切换模式，vertical 模式下 group 与 popup 都会出现。',
  code,
  render: () => {
    let mode: 'horizontal' | 'vertical' | 'inline' = 'horizontal'
    let current = 'mail'
    const state = stateLine('mode: horizontal · selected: mail')
    const frame = create('div', (node) => {
      node.className = 'menu-demo-semantic-frame'
    })
    const element = create('antdwc-menu', (node) => {
      node.items = baseItems
      node.mode = mode
      node.selectedKeys = [current]
      node.openKeys = ['SubMenu']
      node.classes = classes as never
      node.styles = semanticStyles(mode) as never
      node.addEventListener('antdwc-click', (event) => {
        current = (event as CustomEvent).detail.key
        element.selectedKeys = [current]
        state.textContent = `mode: ${mode} · selected: ${current}`
      })
    })
    const applyMode = () => {
      element.mode = mode
      element.items = mode === 'horizontal' ? baseItems : [...baseItems, ...groupItem]
      element.styles = semanticStyles(mode) as never
      element.openKeys = ['SubMenu']
      state.textContent = `mode: ${mode} · selected: ${current}`
    }
    const segmented = create('antdwc-segmented', (node) => {
      node.options = ['horizontal', 'vertical', 'inline']
      node.value = mode
      node.addEventListener('antdwc-update-value', (event) => {
        mode = (event as CustomEvent).detail
        node.value = mode
        applyMode()
      })
    })
    frame.append(segmented, element)
    return menuShell(frame, state)
  },
}
