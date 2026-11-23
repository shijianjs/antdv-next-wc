import type {DemoDefinition} from '../../docs/demo/types'
import {block, breadcrumb, content, footer, logo, menu, sider} from './shared'
import './layout-demo.css'

const items = [
  {key: '1', icon: '📊', label: 'Option 1'},
  {key: '2', icon: '🖥️', label: 'Option 2'},
  {
    key: 'sub1',
    icon: '👤',
    label: 'User',
    children: [
      {key: '3', label: 'Tom'},
      {key: '4', label: 'Bill'},
      {key: '5', label: 'Alex'},
    ],
  },
  {
    key: 'sub2',
    icon: '👥',
    label: 'Team',
    children: [
      {key: '6', label: 'Team 1'},
      {key: '8', label: 'Team 2'},
    ],
  },
  {key: '9', icon: '📁', label: 'Files'},
]

const code = `const items = [
  {key: '1', icon: '📊', label: 'Option 1'},
  {key: '2', icon: '🖥️', label: 'Option 2'},
  {key: 'sub1', icon: '👤', label: 'User', children: [
    {key: '3', label: 'Tom'}, {key: '4', label: 'Bill'}, {key: '5', label: 'Alex'},
  ]},
  {key: 'sub2', icon: '👥', label: 'Team', children: [
    {key: '6', label: 'Team 1'}, {key: '8', label: 'Team 2'},
  ]},
  {key: '9', icon: '📁', label: 'Files'},
]

const sider = create('antdwc-layout-sider', element => {
  element.collapsible = true
  element.append(
    slot('trigger', '‹'),
    create('div', node => {
      node.className = 'layout-logo-vertical'
    }),
    create('antdwc-menu', node => {
      node.theme = 'dark'
      node.mode = 'inline'
      node.items = items
      node.defaultSelectedKeys = ['1']
    }),
  )
  element.addEventListener('antdwc-update-collapsed', event => {
    const icon = element.querySelector('[slot="trigger"]')
    if (icon) icon.textContent = event.detail ? '›' : '‹'
  })
})

const header = create('antdwc-layout-header', element => {
  element.styles = {root: {padding: 0, background: '#fff'}}
})

const content = create('antdwc-layout-content', element => {
  element.styles = {root: {margin: '0 16px'}}
  element.append(
    create('antdwc-breadcrumb', node => {
      node.className = 'layout-breadcrumb'
      node.items = [{title: 'User'}, {title: 'Bill'}]
    }),
    create('div', node => {
      node.className = 'layout-side-card'
      node.append('Bill is a cat.')
    }),
  )
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

const inner = create('antdwc-layout')
inner.append(header, content, footer)

return create('antdwc-layout', element => {
  element.styles = {root: {minHeight: '420px'}}
  element.append(sider, inner)
})`

function render(): HTMLElement {
  const sideSider = sider({width: 200, collapsible: true, trigger: '‹'}, [
    logo(true),
    menu(items, {theme: 'dark', mode: 'inline', selected: ['1']}),
  ])
  sideSider.addEventListener('antdwc-update-collapsed', event => {
    const icon = sideSider.querySelector<HTMLElement>('[slot="trigger"]')
    if (icon) icon.textContent = (event as CustomEvent<boolean>).detail ? '›' : '‹'
  })

  const pageHeader = document.createElement('antdwc-layout-header') as HTMLElement & {
    styles?: {root: Record<string, unknown>}
  }
  pageHeader.styles = {root: {padding: 0, background: '#fff'}}

  const pageContent = content([
    Object.assign(breadcrumb('User', 'Bill'), {className: 'layout-breadcrumb'}),
    block('layout-side-card', 'Bill is a cat.'),
  ], {margin: '0 16px'})

  const inner = document.createElement('antdwc-layout')
  inner.append(pageHeader, pageContent, footer())

  const outer = document.createElement('antdwc-layout') as HTMLElement & {
    styles?: {root: Record<string, unknown>}
  }
  outer.styles = {root: {minHeight: '420px'}}
  outer.append(sideSider, inner)
  return outer
}

export const sideLayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'side',
  title: '侧边布局',
  description: 'Sider 走 `trigger` slot，点击默认触发器后通过 `antdwc-update-collapsed` 把「‹」换成「›」；子菜单展开由 Menu 自己负责。',
  code,
  render,
}

