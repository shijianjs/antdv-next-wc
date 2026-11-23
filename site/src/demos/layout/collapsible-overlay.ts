import type {DemoDefinition} from '../../docs/demo/types'
import {block, content, footer, header, layout, logo, menu, sider} from './shared'
import './layout-demo.css'

const items = ['📊', '🖥️', '👥', '📁'].map((icon, index) => ({
  key: String(index + 1),
  icon,
  label: `nav ${index + 1}`,
}))

const code = `const items = ['📊', '🖥️', '👥', '📁'].map((icon, index) => ({
  key: String(index + 1), icon, label: 'nav ' + (index + 1),
}))

const sider = create('antdwc-layout-sider', element => {
  element.collapsible = true
  element.collapsedWidth = 0
  element.width = 200
  element.styles = {root: {
    position: 'absolute', top: 0, bottom: 0, insetInlineStart: 0, zIndex: 10,
  }}
  element.append(
    slot('trigger', '☰'),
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
})

const header = create('antdwc-layout-header', element => {
  element.styles = {root: {padding: 0, background: '#fff'}}
})

const content = create('antdwc-layout-content', element => {
  element.styles = {root: {margin: '24px 16px 0'}}
  element.append(create('div', node => {
    node.className = 'layout-overlay-card'
    node.append('Content keeps its full width when the sider overlays it.')
  }))
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

const inner = create('antdwc-layout')
inner.append(header, content, footer)

return create('antdwc-layout', element => {
  element.styles = {root: {position: 'relative', minHeight: '360px'}}
  element.append(sider, inner)
})`

function render(): HTMLElement {
  const overlaySider = sider({
    width: 200,
    collapsedWidth: 0,
    collapsible: true,
    trigger: '☰',
    styles: {position: 'absolute', top: 0, bottom: 0, insetInlineStart: 0, zIndex: 10},
  }, [
    logo(true),
    menu(items, {theme: 'dark', mode: 'inline', selected: ['1']}),
  ])

  const pageHeader = document.createElement('antdwc-layout-header') as HTMLElement & {
    styles?: {root: Record<string, unknown>}
  }
  pageHeader.styles = {root: {padding: 0, background: '#fff'}}

  const pageContent = content([
    block('layout-overlay-card', 'Content keeps its full width when the sider overlays it.'),
  ], {margin: '24px 16px 0'})

  const inner = layout([pageHeader, pageContent, footer()])

  const outer = layout([overlaySider, inner], {position: 'relative', minHeight: '360px'})
  return outer
}

export const collapsibleOverlayDemo: DemoDefinition = {
  component: 'layout',
  slug: 'collapsible-overlay',
  title: '悬浮侧边栏',
  description: 'Sider 用 `styles.root` 绝对定位脱离文档流，展开/收起不再挤压内容；触发器仍是 `trigger` slot。',
  code,
  render,
}
