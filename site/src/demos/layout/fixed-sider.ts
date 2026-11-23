import type {DemoDefinition} from '../../docs/demo/types'
import {block, content, footer, header, layout, logo, menu, sider} from './shared'
import './layout-demo.css'

const icons = ['👤', '🎥', '📤', '📊', '☁️', '🗂️', '👥', '🛍️']

const code = `const items = ['👤', '🎥', '📤', '📊', '☁️', '🗂️', '👥', '🛍️'].map((icon, index) => ({
  key: String(index + 1), icon, label: 'nav ' + (index + 1),
}))

const sider = create('antdwc-layout-sider', element => {
  element.width = 200
  element.styles = {root: {
    overflow: 'auto', height: '420px', position: 'sticky',
    insetInlineStart: 0, top: 0, scrollbarWidth: 'thin', scrollbarGutter: 'stable',
  }}
  element.append(
    create('div', node => {
      node.className = 'layout-logo-vertical'
    }),
    create('antdwc-menu', node => {
      node.theme = 'dark'
      node.mode = 'inline'
      node.items = items
      node.defaultSelectedKeys = ['4']
    }),
  )
})

const header = create('antdwc-layout-header', element => {
  element.styles = {root: {padding: 0, background: '#fff'}}
})

const content = create('antdwc-layout-content', element => {
  element.styles = {root: {margin: '24px 16px 0', overflow: 'auto', height: '330px'}}
  const box = create('div', node => {
    node.className = 'layout-fixed-sider-card'
  })
  box.append('long content')
  box.append(create('br'))
  for (let index = 1; index <= 100; index += 1) {
    box.append(index % 20 === 0 ? 'more' : '...')
    box.append(create('br'))
  }
  element.append(box)
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

const inner = create('antdwc-layout')
inner.append(header, content, footer)

return create('antdwc-layout', element => {
  element.append(sider, inner)
})`

function render(): HTMLElement {
  const fixedSider = sider({
    width: 200,
    styles: {
      overflow: 'auto',
      height: '420px',
      position: 'sticky',
      insetInlineStart: 0,
      top: 0,
      scrollbarWidth: 'thin',
      scrollbarGutter: 'stable',
    },
  }, [
    logo(true),
    menu(icons.map((icon, index) => ({key: String(index + 1), icon, label: `nav ${index + 1}`})), {
      theme: 'dark',
      mode: 'inline',
      selected: ['4'],
    }),
  ])

  const pageHeader = document.createElement('antdwc-layout-header') as HTMLElement & {
    styles?: {root: Record<string, unknown>}
  }
  pageHeader.styles = {root: {padding: 0, background: '#fff'}}

  const body = block('layout-fixed-sider-card', 'long content')
  body.append(document.createElement('br'))
  for (let index = 1; index <= 100; index += 1) {
    body.append(index % 20 === 0 ? 'more' : '...')
    body.append(document.createElement('br'))
  }

  const pageContent = content([body], {margin: '24px 16px 0', overflow: 'auto', height: '330px'})
  const inner = layout([pageHeader, pageContent, footer()])
  return layout([fixedSider, inner])
}

export const fixedSiderDemo: DemoDefinition = {
  component: 'layout',
  slug: 'fixed-sider',
  title: '固定侧边栏',
  description: '上游用 `height: 100vh` 的 sticky 侧栏；面板里改成 420px 固定视口，侧栏与长内容各自滚动，行为仍是同一套 `styles.root`。',
  code,
  render,
}


