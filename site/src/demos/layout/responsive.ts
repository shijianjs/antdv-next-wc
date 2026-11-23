import type {DemoDefinition} from '../../docs/demo/types'
import {block, content, footer, header, layout, logo, menu, sider} from './shared'
import './layout-demo.css'

const items = ['👤', '🎥', '📤', '👤'].map((icon, index) => ({
  key: String(index + 1),
  icon,
  label: `nav ${index + 1}`,
}))

const code = `const items = ['👤', '🎥', '📤', '👤'].map((icon, index) => ({
  key: String(index + 1), icon, label: 'nav ' + (index + 1),
}))

const status = create('div', element => {
  element.className = 'layout-status'
  element.append('breakpoint: 未触发')
})

const sider = create('antdwc-layout-sider', element => {
  element.breakpoint = 'lg'
  element.collapsedWidth = 0
  element.append(
    slot('trigger', '☰'),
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
  element.addEventListener('antdwc-breakpoint', event => {
    status.textContent = 'breakpoint: ' + (event.detail ? '已触发（< lg）' : '未触发')
  })
  element.addEventListener('antdwc-collapse', event => {
    status.textContent = 'collapse: ' + event.detail[0] + ' / ' + event.detail[1]
  })
})

const header = create('antdwc-layout-header', element => {
  element.styles = {root: {padding: 0, background: '#fff'}}
})

const content = create('antdwc-layout-content', element => {
  element.styles = {root: {margin: '24px 16px 0'}}
  element.append(create('div', node => {
    node.className = 'layout-responsive-card'
    node.append('content')
  }))
})

const footer = create('antdwc-layout-footer', element => {
  element.styles = {root: {textAlign: 'center'}}
  element.append('Antdv Next ©' + new Date().getFullYear() + ' Created by Ant UED')
})

const inner = create('antdwc-layout')
inner.append(header, content, footer)

const outer = create('antdwc-layout')
outer.append(sider, inner)

const wrapper = create('div')
wrapper.append(outer, status)
return wrapper`

function render(): HTMLElement {
  const status = block('layout-status', 'breakpoint: 未触发')

  const responsiveSider = sider({
    width: 200,
    collapsedWidth: 0,
    breakpoint: 'lg',
    trigger: '☰',
  }, [
    logo(true),
    menu(items, {theme: 'dark', mode: 'inline', selected: ['4']}),
  ])

  responsiveSider.addEventListener('antdwc-breakpoint', event => {
    status.textContent = `breakpoint: ${(event as CustomEvent<boolean>).detail ? '已触发（< lg）' : '未触发'}`
  })
  responsiveSider.addEventListener('antdwc-collapse', event => {
    const detail = (event as CustomEvent<[boolean, string]>).detail
    status.textContent = `collapse: ${detail[0]} / ${detail[1]}`
  })

  const pageHeader = document.createElement('antdwc-layout-header') as HTMLElement & {
    styles?: {root: Record<string, unknown>}
  }
  pageHeader.styles = {root: {padding: 0, background: '#fff'}}

  const pageContent = content([block('layout-responsive-card', 'content')], {margin: '24px 16px 0'})

  const wrapper = document.createElement('div')
  wrapper.append(layout([responsiveSider, layout([pageHeader, pageContent, footer()])]), status)
  return wrapper
}

export const responsiveLayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'responsive',
  title: '响应式布局',
  description: '`breakpoint="lg"` 与 `collapsedWidth=0` 由窗口宽度驱动；断点与折叠事件会写回演示下方的状态行。',
  code,
  render,
}
