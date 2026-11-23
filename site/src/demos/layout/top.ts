import type {DemoDefinition} from '../../docs/demo/types'
import {block, breadcrumb, content, footer, header, logo, menu} from './shared'
import './layout-demo.css'

const code = `const items = Array.from({length: 15}, (_, index) => ({key: String(index + 1), label: 'nav ' + (index + 1)}))
const header = create('antdwc-layout-header', element => {
  element.styles = {root: {display: 'flex', alignItems: 'center'}}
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
      node.className = 'layout-top-card'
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
  const items = Array.from({length: 15}, (_, index) => ({
    key: String(index + 1),
    label: `nav ${index + 1}`,
  }))

  const pageHeader = header(
    logo(),
    menu(items, {theme: 'dark', mode: 'horizontal', selected: ['2']}),
  )
  const horizontal = pageHeader.lastElementChild as HTMLElement
  horizontal.className = 'layout-menu-fill'

  const pageContent = content([
    Object.assign(breadcrumb('Home', 'List', 'App'), {className: 'layout-breadcrumb'}),
    block('layout-top-card', 'Content'),
  ], {padding: '0 48px'})

  return createLayout([pageHeader, pageContent, footer()])
}

function createLayout(children: Node[]): HTMLElement {
  const element = document.createElement('antdwc-layout')
  element.append(...children)
  return element
}

export const topLayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'top',
  title: '顶部-侧边布局-通栏',
  description: '最基础的「上-中-下」结构：Header 用 `styles.root` 变成 flex 行，横向 Menu 靠宿主 `flex:1` 撑满。',
  code,
  render,
}
