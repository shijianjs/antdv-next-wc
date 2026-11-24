import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, menuShell, stateLine, type MenuItemModel} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {
    key: '1',
    icon: glyph('✉'),
    label: 'Navigation One',
    children: [
      {key: '11', label: 'Option 1'},
      {key: '12', label: 'Option 2'},
      {key: '13', label: 'Option 3'},
      {key: '14', label: 'Option 4'},
    ],
  },
  {
    key: '2',
    icon: glyph('▦'),
    label: 'Navigation Two',
    children: [
      {key: '21', label: 'Option 1'},
      {key: '22', label: 'Option 2'},
      {
        key: '23',
        label: 'Submenu',
        children: [
          {key: '231', label: 'Option 1'},
          {key: '232', label: 'Option 2'},
          {key: '233', label: 'Option 3'},
        ],
      },
      {
        key: '24',
        label: 'Submenu 2',
        children: [
          {key: '241', label: 'Option 1'},
          {key: '242', label: 'Option 2'},
          {key: '243', label: 'Option 3'},
        ],
      },
    ],
  },
  {
    key: '3',
    icon: glyph('⚙'),
    label: 'Navigation Three',
    children: [
      {key: '31', label: 'Option 1'},
      {key: '32', label: 'Option 2'},
      {key: '33', label: 'Option 3'},
      {key: '34', label: 'Option 4'},
    ],
  },
]

function levels(list: MenuItemModel[], map: Record<string, number> = {}, level = 1): Record<string, number> {
  for (const item of list) {
    if (item.key) map[item.key] = level
    if (item.children) levels(item.children, map, level + 1)
  }
  return map
}

const levelKeys = levels(items)

const code = `const items = [
  { key: '1', icon: h('span', { className: 'menu-demo-glyph' }, '✉'), label: 'Navigation One', children: [
    { key: '11', label: 'Option 1' }, { key: '12', label: 'Option 2' },
    { key: '13', label: 'Option 3' }, { key: '14', label: 'Option 4' },
  ] },
  { key: '2', icon: h('span', { className: 'menu-demo-glyph' }, '▦'), label: 'Navigation Two', children: [
    { key: '21', label: 'Option 1' }, { key: '22', label: 'Option 2' },
    { key: '23', label: 'Submenu', children: [
      { key: '231', label: 'Option 1' }, { key: '232', label: 'Option 2' }, { key: '233', label: 'Option 3' },
    ] },
    { key: '24', label: 'Submenu 2', children: [
      { key: '241', label: 'Option 1' }, { key: '242', label: 'Option 2' }, { key: '243', label: 'Option 3' },
    ] },
  ] },
  { key: '3', icon: h('span', { className: 'menu-demo-glyph' }, '⚙'), label: 'Navigation Three', children: [
    { key: '31', label: 'Option 1' }, { key: '32', label: 'Option 2' },
    { key: '33', label: 'Option 3' }, { key: '34', label: 'Option 4' },
  ] },
]

const levelKeys = {}
function walk(list, level = 1) {
  for (const item of list) {
    if (item.key) levelKeys[item.key] = level
    if (item.children) walk(item.children, level + 1)
  }
}
walk(items)

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'open: 2,23' })
let openKeys = ['2', '23']
const menu = create('antdwc-menu', node => {
  node.mode = 'inline'
  node.items = items
  node.defaultSelectedKeys = ['231']
  node.openKeys = openKeys
  node.styles = { root: { width: '256px' } }
})
menu.addEventListener('antdwc-openChange', event => {
  const next = event.detail
  const current = next.find(key => !openKeys.includes(key))
  if (current !== undefined) {
    const repeat = next.filter(key => key !== current).findIndex(key => levelKeys[key] === levelKeys[current])
    openKeys = next.filter((_, index) => index !== repeat).filter(key => levelKeys[key] <= levelKeys[current])
  } else {
    openKeys = next
  }
  menu.openKeys = openKeys
  state.textContent = 'open: ' + (openKeys.join(',') || 'none')
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(menu, state)
})`

function applyKeys(keys: string[], element: HTMLElementTagNameMap['antdwc-menu'], state: HTMLElement, previous: string[]): string[] {
  const current = keys.find(key => !previous.includes(key))
  let next = keys
  if (current !== undefined) {
    const repeat = keys.filter(key => key !== current).findIndex(key => levelKeys[key] === levelKeys[current])
    next = keys.filter((_, index) => index !== repeat).filter(key => (levelKeys[key] ?? 0) <= (levelKeys[current] ?? 0))
  }
  element.openKeys = next
  state.textContent = `open: ${next.join(',') || 'none'}`
  return next
}

/** Only one branch stays open at each level, like the upstream "sider current" demo. */
export const siderCurrentMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'sider-current',
  title: '只展开当前父级菜单',
  description: '点击分支时收起同层其他分支；`open-change` 里按 key 层级过滤，保持菜单聚焦。',
  code,
  render: () => {
    const state = stateLine('open: 2,23')
    let openKeys = ['2', '23']
    const element = create('antdwc-menu', (node) => {
      node.mode = 'inline'
      node.items = items
      node.defaultSelectedKeys = ['231']
      node.openKeys = openKeys
      node.styles = {root: {width: '256px'}}
    })
    element.addEventListener('antdwc-openChange', (event) => {
      openKeys = applyKeys((event as CustomEvent).detail, element, state, openKeys)
    })
    return menuShell(element, state)
  },
}
