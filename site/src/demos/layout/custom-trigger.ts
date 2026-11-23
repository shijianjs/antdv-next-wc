import type {DemoDefinition} from '../../docs/demo/types'
import {slot} from '../../dom'
import {content, footer, header, layout, logo, menu, sider} from './shared'
import './layout-demo.css'

const items = ['👤', '🎥', '📤'].map((icon, index) => ({
  key: String(index + 1),
  icon,
  label: `nav ${index + 1}`,
}))

const code = `const items = ['👤', '🎥', '📤'].map((icon, index) => ({
  key: String(index + 1), icon, label: 'nav ' + (index + 1),
}))

const icon = slot('icon', '☰')
const button = create('antdwc-button', element => {
  element.type = 'text'
  element.styles = {root: {width: '64px', height: '64px', fontSize: '16px'}}
  element.append(icon)
})

const sider = create('antdwc-layout-sider', element => {
  element.collapsible = true
  element.trigger = null
  element.append(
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
  button.addEventListener('click', () => {
    element.collapsed = !element.collapsed
    icon.textContent = element.collapsed ? '☷' : '☰'
  })
})

const header = create('antdwc-layout-header', element => {
  element.styles = {root: {padding: 0}}
  element.append(button)
})

const content = create('antdwc-layout-content', element => {
  element.styles = {root: {margin: '24px 16px', padding: '24px', minHeight: '280px', background: '#fff', borderRadius: '8px'}}
  element.append('Content')
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

const inner = create('antdwc-layout')
inner.append(header, content, footer)

const outer = create('antdwc-layout')
outer.append(sider, inner)
return outer`

function render(): HTMLElement {
  const icon = slot('icon', '☰')

  const button = document.createElement('antdwc-button') as HTMLElement & {
    type: string
    styles?: {root: Record<string, unknown>}
  }
  button.type = 'text'
  button.styles = {root: {width: '64px', height: '64px', fontSize: '16px'}}
  button.append(icon)

  const customSider = sider({
    collapsible: true,
    trigger: null,
    width: 200,
  }, [
    logo(true),
    menu(items, {theme: 'dark', mode: 'inline', selected: ['1']}),
  ])
  button.addEventListener('click', () => {
    const host = customSider as HTMLElement & {collapsed: boolean}
    host.collapsed = !host.collapsed
    icon.textContent = host.collapsed ? '☷' : '☰'
  })

  const pageHeader = document.createElement('antdwc-layout-header') as HTMLElement & {
    styles?: {root: Record<string, unknown>}
  }
  pageHeader.styles = {root: {padding: 0}}
  pageHeader.append(button)

  const pageContent = content(['Content'], {
    margin: '24px 16px',
    padding: '24px',
    minHeight: '280px',
    background: '#fff',
    borderRadius: '8px',
  })

  return layout([
    customSider,
    layout([pageHeader, pageContent, footer()]),
  ])
}

export const customTriggerDemo: DemoDefinition = {
  component: 'layout',
  slug: 'custom-trigger',
  title: '自定义触发器',
  description: '`trigger = null` 关掉默认触发器，Header 里的按钮直接翻转宿主 `collapsed`；图标用字符占位，未引入图标包。',
  code,
  render,
}
