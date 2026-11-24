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
    label: 'Navigation Two',
    icon: glyph('▦'),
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
    label: 'Navigation Three',
    icon: glyph('⚙'),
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
    label: h('a', {href: 'https://ant.design', target: '_blank', rel: 'noopener noreferrer'}, 'Antdv Next'),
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
    label: h('a', { href: 'https://ant.design', target: '_blank', rel: 'noopener noreferrer' }, 'Antdv Next') },
]

let mode = 'inline'
let theme = 'light'
const state = create('div', node => { node.className = 'menu-demo-state'; node.textContent = 'mode: inline · theme: light' })
const menu = create('antdwc-menu', node => {
  node.mode = mode
  node.theme = theme
  node.items = items
  node.defaultSelectedKeys = ['1']
  node.defaultOpenKeys = ['sub1']
  node.styles = { root: { width: '256px' } }
})
const modeSwitch = create('antdwc-switch', node => {
  node.checked = false
  node.addEventListener('antdwc-update-checked', event => {
    node.checked = event.detail
    mode = event.detail ? 'vertical' : 'inline'
    menu.mode = mode
    state.textContent = 'mode: ' + mode + ' · theme: ' + theme
  })
})
const themeSwitch = create('antdwc-switch', node => {
  node.checked = false
  node.addEventListener('antdwc-update-checked', event => {
    node.checked = event.detail
    theme = event.detail ? 'dark' : 'light'
    menu.theme = theme
    state.textContent = 'mode: ' + mode + ' · theme: ' + theme
  })
})

const bar = create('div', node => {
  node.className = 'menu-demo-controls'
  node.append(
    modeSwitch,
    create('span', child => { child.textContent = 'Change Mode' }),
    create('antdwc-divider', child => { child.type = 'vertical' }),
    themeSwitch,
    create('span', child => { child.textContent = 'Change Style' }),
  )
})

return create('div', node => {
  node.className = 'menu-demo-shell'
  node.append(bar, menu, state)
})`

/** Switch between inline/vertical and light/dark at runtime. */
export const switchModeMenuDemo: DemoDefinition = {
  component: 'menu',
  slug: 'switch-mode',
  title: '切换菜单类型',
  description: '两个开关分别切换 `mode`（inline/vertical）与 `theme`（light/dark），菜单不重建，状态同步记录。',
  code,
  render: () => {
    let mode: 'inline' | 'vertical' = 'inline'
    let theme: 'light' | 'dark' = 'light'
    const state = stateLine('mode: inline · theme: light')
    const element = create('antdwc-menu', (node) => {
      node.mode = mode
      node.theme = theme
      node.items = items
      node.defaultSelectedKeys = ['1']
      node.defaultOpenKeys = ['sub1']
      node.styles = {root: {width: '256px'}}
    })
    const modeSwitch = toggle(false, 'On', 'Off')
    modeSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      modeSwitch.checked = enabled
      mode = enabled ? 'vertical' : 'inline'
      element.mode = mode
      state.textContent = `mode: ${mode} · theme: ${theme}`
    })
    const themeSwitch = toggle(false, 'On', 'Off')
    themeSwitch.addEventListener('antdwc-update-checked', (event) => {
      const enabled = Boolean((event as CustomEvent).detail)
      themeSwitch.checked = enabled
      theme = enabled ? 'dark' : 'light'
      element.theme = theme
      state.textContent = `mode: ${mode} · theme: ${theme}`
    })
    const bar = create('div', (node) => {
      node.className = 'menu-demo-controls'
      node.append(
        labelled(modeSwitch, 'Change Mode'),
        create('antdwc-divider', (child) => {
          child.type = 'vertical'
        }),
        labelled(themeSwitch, 'Change Style'),
      )
    })
    return menuShell(bar, element, state)
  },
}
