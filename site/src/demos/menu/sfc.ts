import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {glyph, labelled, menuShell, stateLine, toggle, type MenuItemModel} from './shared'
import './menu-demo.css'

const items: MenuItemModel[] = [
  {key: '1', icon: glyph('✉'), label: 'Navigation One'},
  {key: '2', icon: glyph('☀'), label: 'Navigation Two'},
  {
    key: 'sub1',
    icon: glyph('▦'),
    label: 'Navigation Two',
    children: [
      {key: '3', label: 'Option 3'},
      {key: '4', label: 'Option 4'},
      {
        key: 'sub1-2',
        label: 'Submenu',
        children: [
          {key: '5', label: 'Option 5'},
          {key: '6', label: 'Option 6'},
        ],
      },
    ],
  },
  {
    key: 'sub2',
    icon: glyph('⚙'),
    label: 'Navigation Three',
    children: [
      {key: '7', label: 'Option 7'},
      {key: '8', label: 'Option 8'},
      {key: '9', label: 'Option 9'},
      {key: '10', label: 'Option 10'},
    ],
  },
  {
    key: 'link',
    icon: glyph('⇗'),
    label: h('a', {href: 'https://antdv-next.com', target: '_blank', rel: 'noopener noreferrer'}, 'Antdv Next'),
  },
]

const code = `const items = [
  { key: '1', icon: h('span', { className: 'menu-demo-glyph' }, '✉'), label: 'Navigation One' },
  { key: '2', icon: h('span', { className: 'menu-demo-glyph' }, '☀'), label: 'Navigation Two' },
  { key: 'sub1', label: 'Navigation Two', icon: h('span', { className: 'menu-demo-glyph' }, '▦'), children: [
    { key: '3', label: 'Option 3' }, { key: '4', label: 'Option 4' },
    { key: 'sub1-2', label: 'Submenu', children: [
      { key: '5', label: 'Option 5' }, { key: '6', label: 'Option 6' },
    ] },
  ] },
  { key: 'sub2', label: 'Navigation Three', icon: h('span', { className: 'menu-demo-glyph' }, '⚙'), children: [
    { key: '7', label: 'Option 7' }, { key: '8', label: 'Option 8' },
    { key: '9', label: 'Option 9' }, { key: '10', label: 'Option 10' },
  ] },
  { key: 'link', icon: h('span', { className: 'menu-demo-glyph' }, '⇗'),
    label: h('a', { href: 'https://antdv-next.com', target: '_blank', rel: 'noopener noreferrer' }, 'Antdv Next') },
]

let mode = 'inline'
let theme = 'light'
let collapsed = false
let openKeys = ['sub1']
let cachedOpenKeys = ['sub1']
let selectedKeys = ['1']

const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'mode: inline · collapsed: false · open: sub1' })
const menu = create('antdwc-menu', node => {
  node.mode = mode
  node.theme = theme
  node.inlineCollapsed = false
  node.items = items
  node.selectedKeys = selectedKeys
  node.openKeys = openKeys
  node.styles = { root: { width: '256px' } }
})
const expandSwitch = create('antdwc-switch', node => { node.checked = true })
const collapseSwitch = create('antdwc-switch', node => { node.checked = false })
const modeSwitch = create('antdwc-switch', node => { node.checked = false })
const themeSwitch = create('antdwc-switch', node => { node.checked = false })

function status() {
  state.textContent = 'mode: ' + mode + ' · collapsed: ' + collapsed + ' · open: ' + (openKeys.join(',') || 'none')
}
function syncExpand() {
  expandSwitch.disabled = collapsed
  expandSwitch.checked = !collapsed && openKeys.length > 0
}
function setOpen(keys) {
  openKeys = keys
  if (!collapsed) cachedOpenKeys = [...keys]
  menu.openKeys = keys
  syncExpand()
  status()
}

themeSwitch.addEventListener('antdwc-update-checked', event => {
  themeSwitch.checked = event.detail
  theme = event.detail ? 'dark' : 'light'
  menu.theme = theme
  status()
})
modeSwitch.addEventListener('antdwc-update-checked', event => {
  modeSwitch.checked = event.detail
  mode = event.detail ? 'vertical' : 'inline'
  menu.mode = mode
  menu.inlineCollapsed = mode === 'inline' && collapsed
  menu.styles = { root: { width: menu.inlineCollapsed ? '80px' : '256px' } }
  status()
})
collapseSwitch.addEventListener('antdwc-update-checked', event => {
  collapseSwitch.checked = event.detail
  collapsed = event.detail
  if (collapsed) {
    cachedOpenKeys = [...openKeys]
    setOpen([])
  } else {
    setOpen([...cachedOpenKeys])
  }
  menu.inlineCollapsed = mode === 'inline' && collapsed
  menu.styles = { root: { width: menu.inlineCollapsed ? '80px' : '256px' } }
  status()
})
expandSwitch.addEventListener('antdwc-update-checked', event => {
  expandSwitch.checked = event.detail
  if (!collapsed) setOpen(event.detail ? ['sub1', 'sub1-2', 'sub2'] : [])
})
menu.addEventListener('antdwc-openChange', event => {
  if (!collapsed) setOpen(event.detail)
})
menu.addEventListener('antdwc-click', event => {
  selectedKeys = [event.detail.key]
  menu.selectedKeys = selectedKeys
  status()
})

const bar = create('div', node => {
  node.className = 'menu-demo-controls'
  node.append(
    modeSwitch, create('span', child => { child.textContent = 'Change Mode' }),
    create('antdwc-divider', child => { child.type = 'vertical' }),
    collapseSwitch, create('span', child => { child.textContent = 'Inline Collapsed' }),
    create('antdwc-divider', child => { child.type = 'vertical' }),
    expandSwitch, create('span', child => { child.textContent = 'Expand All' }),
    create('antdwc-divider', child => { child.type = 'vertical' }),
    themeSwitch, create('span', child => { child.textContent = 'Change Style' }),
  )
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(bar, menu, state)
})`

/** The SFC child-tag tree rewritten as an items object, with the same controls. */
export const sfcMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'sfc',
  title: 'SFC 菜单',
  description: 'WC 没有 `a-menu-item` / `a-sub-menu` 子标签，这里把等价 SFC 结构写成 `items`；四个开关控制模式、折叠、全展开与主题。',
  code,
  render: () => {
    let mode: 'inline' | 'vertical' = 'inline'
    let theme: 'light' | 'dark' = 'light'
    let collapsed = false
    let openKeys = ['sub1']
    let cachedOpenKeys = ['sub1']
    let selectedKeys = ['1']
    const state = stateLine('mode: inline · collapsed: false · open: sub1')
    const element = create('antdwc-menu', (node) => {
      node.mode = mode
      node.theme = theme
      node.inlineCollapsed = false
      node.items = items
      node.selectedKeys = selectedKeys
      node.openKeys = openKeys
      node.styles = {root: {width: '256px'}}
    })
    const expandSwitch = toggle(true, 'On', 'Off')
    const collapseSwitch = toggle(false, 'On', 'Off')
    const modeSwitch = toggle(false, 'On', 'Off')
    const themeSwitch = toggle(false, 'On', 'Off')

    const status = () => {
      state.textContent = `mode: ${mode} · collapsed: ${collapsed} · open: ${openKeys.join(',') || 'none'}`
    }
    const syncExpand = () => {
      expandSwitch.disabled = collapsed
      expandSwitch.checked = !collapsed && openKeys.length > 0
    }
    const setOpen = (keys: string[]) => {
      openKeys = keys
      if (!collapsed) cachedOpenKeys = [...keys]
      element.openKeys = keys
      syncExpand()
      status()
    }

    themeSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      themeSwitch.checked = enabled
      theme = enabled ? 'dark' : 'light'
      element.theme = theme
      status()
    })
    modeSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      modeSwitch.checked = enabled
      mode = enabled ? 'vertical' : 'inline'
      element.mode = mode
      element.inlineCollapsed = mode === 'inline' && collapsed
      element.styles = {root: {width: element.inlineCollapsed ? '80px' : '256px'}}
      status()
    })
    collapseSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      collapseSwitch.checked = enabled
      collapsed = enabled
      if (collapsed) {
        cachedOpenKeys = [...openKeys]
        setOpen([])
      } else {
        setOpen([...cachedOpenKeys])
      }
      element.inlineCollapsed = mode === 'inline' && collapsed
      element.styles = {root: {width: element.inlineCollapsed ? '80px' : '256px'}}
      status()
    })
    expandSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      expandSwitch.checked = enabled
      if (!collapsed) setOpen(enabled ? ['sub1', 'sub1-2', 'sub2'] : [])
    })
    element.addEventListener('antdwc-openChange', (event) => {
      if (!collapsed) setOpen((event as CustomEvent).detail)
    })
    element.addEventListener('antdwc-click', (event) => {
      selectedKeys = [(event as CustomEvent).detail.key]
      element.selectedKeys = selectedKeys
      status()
    })

    const bar = create('div', (node) => {
      node.className = 'menu-demo-controls'
      node.append(
        labelled(modeSwitch, 'Change Mode'),
        create('antdwc-divider', (child) => {
          child.type = 'vertical'
        }),
        labelled(collapseSwitch, 'Inline Collapsed'),
        create('antdwc-divider', (child) => {
          child.type = 'vertical'
        }),
        labelled(expandSwitch, 'Expand All'),
        create('antdwc-divider', (child) => {
          child.type = 'vertical'
        }),
        labelled(themeSwitch, 'Change Style'),
      )
    })
    return menuShell(bar, element, state)
  },
}
