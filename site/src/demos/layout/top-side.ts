import type {DemoDefinition} from '../../docs/demo/types'
import {block, breadcrumb, content, footer, header, layout, logo, menu, sider} from './shared'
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

const body = create('div', element => {
  element.className = 'layout-demo-body'
  element.append(
    create('antdwc-breadcrumb', node => {
      node.className = 'layout-breadcrumb'
      node.items = [{title: 'Home'}, {title: 'List'}, {title: 'App'}]
    }),
    create('antdwc-layout', inner => {
      inner.styles = {root: {background: '#fff', borderRadius: '8px', padding: '24px 0'}}
      inner.append(
        create('antdwc-layout-sider', sider => {
          sider.width = 200
          sider.styles = {root: {background: '#fff'}}
          sider.append(create('antdwc-menu', node => {
            node.mode = 'inline'
            node.items = items2
            node.defaultSelectedKeys = ['1']
            node.defaultOpenKeys = ['sub1']
          }))
        }),
        create('antdwc-layout-content', node => {
          node.styles = {root: {padding: '0 24px', minHeight: '280px'}}
          node.append('Content')
        }),
      )
    }),
  )
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

return create('antdwc-layout', element => {
  element.append(header, body, footer)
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

  const inner = layout([
    innerSider,
    content(['Content'], {padding: '0 24px', minHeight: '280px'}),
  ], {background: '#fff', borderRadius: '8px', padding: '24px 0'})

  const body = block('layout-demo-body',
    Object.assign(breadcrumb('Home', 'List', 'App'), {className: 'layout-breadcrumb'}),
    inner,
  )

  return layout([pageHeader, body, footer()])
}

export const topSideLayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'top-side',
  title: '顶部-侧边布局',
  description: '顶部横向导航 + 白色侧栏：内层 Layout、Sider 的背景和圆角都由 `styles.root` 下发，Sider 的 `width` 仍是真实属性。',
  code,
  render,
}
