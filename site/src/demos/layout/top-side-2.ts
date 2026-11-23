import type {DemoDefinition} from '../../docs/demo/types'
import {breadcrumb, content, header, layout, logo, menu, sider} from './shared'
import './layout-demo.css'

const items1 = ['1', '2', '3'].map(key => ({key, label: `nav ${key}`}))

const items2 = ['👤', '💻', '🔔'].map((icon, index) => ({
  key: `sub${index + 1}`,
  icon,
  label: `subnav ${index + 1}`,
  children: Array.from({length: 4}, (_, childIndex) => {
    const key = index * 4 + childIndex + 1
    return {key: String(key), label: `option${key}`}
  }),
}))

const code = `const items1 = ['1', '2', '3'].map(key => ({key, label: 'nav ' + key}))
const items2 = ['👤', '💻', '🔔'].map((icon, index) => ({
  key: 'sub' + (index + 1),
  icon,
  label: 'subnav ' + (index + 1),
  children: Array.from({length: 4}, (_, childIndex) => {
    const key = index * 4 + childIndex + 1
    return {key: String(key), label: 'option' + key}
  }),
}))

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
      node.items = items1
      node.defaultSelectedKeys = ['2']
    }),
  )
})

const sider = create('antdwc-layout-sider', element => {
  element.width = 200
  element.styles = {root: {background: '#fff'}}
  element.append(create('antdwc-menu', node => {
    node.mode = 'inline'
    node.items = items2
    node.defaultSelectedKeys = ['1']
    node.defaultOpenKeys = ['sub1']
  }))
})

const main = create('antdwc-layout', element => {
  element.styles = {root: {padding: '0 24px 24px'}}
  element.append(
    create('antdwc-breadcrumb', node => {
      node.className = 'layout-breadcrumb'
      node.items = [{title: 'Home'}, {title: 'List'}, {title: 'App'}]
    }),
    create('antdwc-layout-content', node => {
      node.styles = {root: {background: '#fff', borderRadius: '8px', padding: '24px', minHeight: '280px'}}
      node.append('Content')
    }),
  )
})

const inner = create('antdwc-layout')
inner.append(sider, main)

return create('antdwc-layout', element => {
  element.append(header, inner)
})`

function render(): HTMLElement {
  const pageHeader = header(
    logo(),
    menu(items1, {theme: 'dark', mode: 'horizontal', selected: ['2']}),
  )
  ;(pageHeader.lastElementChild as HTMLElement).className = 'layout-menu-fill'

  const innerSider = sider({width: 200, styles: {background: '#fff'}}, [
    menu(items2, {mode: 'inline', selected: ['1'], open: ['sub1']}),
  ])

  const main = layout([
    Object.assign(breadcrumb('Home', 'List', 'App'), {className: 'layout-breadcrumb'}),
    content(['Content'], {background: '#fff', borderRadius: '8px', padding: '24px', minHeight: '280px'}),
  ], {padding: '0 24px 24px'})

  return layout([pageHeader, layout([innerSider, main])])
}

export const topSide2LayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'top-side-2',
  title: '顶部-侧边布局-2',
  description: '顶部导航下再嵌一层「Sider + 内层 Layout」，面包屑与内容卡片都是内层 Layout 的直接子节点。',
  code,
  render,
}
