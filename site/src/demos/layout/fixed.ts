import type {DemoDefinition} from '../../docs/demo/types'
import {block, breadcrumb, content, footer, header, layout, logo, menu} from './shared'
import './layout-demo.css'

const items = ['1', '2', '3'].map(key => ({key, label: `nav ${key}`}))

const code = `const items = ['1', '2', '3'].map(key => ({key, label: 'nav ' + key}))

const header = create('antdwc-layout-header', element => {
  element.styles = {root: {
    position: 'sticky', top: 0, zIndex: 1, width: '100%',
    display: 'flex', alignItems: 'center',
  }}
  element.append(
    create('div', node => {
      node.className = 'layout-logo'
    }),
    create('antdwc-menu', node => {
      node.className = 'layout-menu-fill'
      node.theme = 'dark'
      node.mode = 'horizontal'
      node.items = items
      node.defaultSelectedKeys = ['2']
    }),
  )
})

const content = create('antdwc-layout-content', element => {
  element.styles = {root: {padding: '0 48px'}}
  element.append(
    create('antdwc-breadcrumb', node => {
      node.className = 'layout-breadcrumb'
      node.items = [{title: 'Home'}, {title: 'List'}, {title: 'App'}]
    }),
    create('div', node => {
      node.className = 'layout-fixed-card'
      node.append('Content')
    }),
  )
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

return create('antdwc-layout', element => {
  element.append(header, content, footer)
})`

function render(): HTMLElement {
  const pageHeader = header(
    logo(),
    menu(items, {theme: 'dark', mode: 'horizontal', selected: ['2']}),
  )
  pageHeader.styles = {
    root: {
      position: 'sticky',
      top: 0,
      zIndex: 1,
      width: '100%',
      display: 'flex',
      alignItems: 'center',
    },
  }
  ;(pageHeader.lastElementChild as HTMLElement).className = 'layout-menu-fill'

  const pageContent = content([
    Object.assign(breadcrumb('Home', 'List', 'App'), {className: 'layout-breadcrumb'}),
    block('layout-fixed-card', 'Content'),
  ], {padding: '0 48px'})

  return layout([pageHeader, pageContent, footer()])
}

export const fixedLayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'fixed',
  title: '固定头部',
  description: 'Header 通过 `styles.root` 拿到 `position: sticky`，横向 Menu 继续用宿主 `flex:1` 占满剩余宽度。',
  code,
  render,
}
