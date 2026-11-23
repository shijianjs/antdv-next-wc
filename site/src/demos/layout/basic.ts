import type {DemoDefinition} from '../../docs/demo/types'
import {layout, sider} from './shared'
import './layout-demo.css'

const headerStyle = {
  textAlign: 'center',
  color: '#fff',
  height: 64,
  lineHeight: '64px',
  paddingInline: 48,
  backgroundColor: '#4096ff',
}

const contentStyle = {
  textAlign: 'center',
  minHeight: 120,
  lineHeight: '120px',
  color: '#fff',
  backgroundColor: '#0958d9',
}

const footerStyle = {textAlign: 'center', color: '#fff', backgroundColor: '#4096ff'}

const code = `const headerStyle = {textAlign: 'center', color: '#fff', height: 64, lineHeight: '64px', paddingInline: 48, backgroundColor: '#4096ff'}
const contentStyle = {textAlign: 'center', minHeight: 120, lineHeight: '120px', color: '#fff', backgroundColor: '#0958d9'}
const footerStyle = {textAlign: 'center', color: '#fff', backgroundColor: '#4096ff'}

const part = (tag, text, styles) => create(tag, element => {
  element.styles = {root: styles}
  element.append(text)
})

const siderPart = () => create('antdwc-layout-sider', element => {
  element.width = '25%'
  element.styles = {root: {textAlign: 'center', lineHeight: '120px', color: '#fff', backgroundColor: '#1677ff'}}
  element.append('Sider')
})

const layoutPart = (...children) => {
  const element = create('antdwc-layout')
  element.className = 'layout-basic-item'
  element.append(...children)
  return element
}

const flex = create('antdwc-flex', element => {
  element.gap = 'medium'
  element.wrap = true
})

flex.append(
  layoutPart(
    part('antdwc-layout-header', 'Header', headerStyle),
    part('antdwc-layout-content', 'Content', contentStyle),
    part('antdwc-layout-footer', 'Footer', footerStyle),
  ),
  layoutPart(
    part('antdwc-layout-header', 'Header', headerStyle),
    create('antdwc-layout', element => {
      element.append(
        siderPart(),
        part('antdwc-layout-content', 'Content', contentStyle),
      )
    }),
    part('antdwc-layout-footer', 'Footer', footerStyle),
  ),
  layoutPart(
    part('antdwc-layout-header', 'Header', headerStyle),
    create('antdwc-layout', element => {
      element.append(
        part('antdwc-layout-content', 'Content', contentStyle),
        siderPart(),
      )
    }),
    part('antdwc-layout-footer', 'Footer', footerStyle),
  ),
  layoutPart(
    siderPart(),
    create('antdwc-layout', element => {
      element.append(
        part('antdwc-layout-header', 'Header', headerStyle),
        part('antdwc-layout-content', 'Content', contentStyle),
        part('antdwc-layout-footer', 'Footer', footerStyle),
      )
    }),
  ),
)

return flex`

function part(tag: string, text: string, styles: Record<string, unknown>): HTMLElement {
  const element = document.createElement(tag) as HTMLElement & {styles?: {root: Record<string, unknown>}}
  element.styles = {root: styles}
  element.append(text)
  return element
}

function siderPart(): HTMLElement {
  return sider({
    width: '25%',
    styles: {textAlign: 'center', lineHeight: '120px', color: '#fff', backgroundColor: '#1677ff'},
  }, ['Sider'])
}

function layoutPart(children: Node[]): HTMLElement {
  const element = layout(children)
  element.className = 'layout-basic-item'
  return element
}

function render(): HTMLElement {
  const flex = document.createElement('antdwc-flex') as HTMLElement & {gap: string; wrap: boolean}
  flex.className = 'layout-basic'
  flex.gap = 'medium'
  flex.wrap = true

  flex.append(
    layoutPart([
      part('antdwc-layout-header', 'Header', headerStyle),
      part('antdwc-layout-content', 'Content', contentStyle),
      part('antdwc-layout-footer', 'Footer', footerStyle),
    ]),
    layoutPart([
      part('antdwc-layout-header', 'Header', headerStyle),
      layout([
        siderPart(),
        part('antdwc-layout-content', 'Content', contentStyle),
      ]),
      part('antdwc-layout-footer', 'Footer', footerStyle),
    ]),
    layoutPart([
      part('antdwc-layout-header', 'Header', headerStyle),
      layout([
        part('antdwc-layout-content', 'Content', contentStyle),
        siderPart(),
      ]),
      part('antdwc-layout-footer', 'Footer', footerStyle),
    ]),
    layoutPart([
      siderPart(),
      layout([
        part('antdwc-layout-header', 'Header', headerStyle),
        part('antdwc-layout-content', 'Content', contentStyle),
        part('antdwc-layout-footer', 'Footer', footerStyle),
      ]),
    ]),
  )
  return flex
}

export const basicLayoutDemo: DemoDefinition = {
  component: 'layout',
  slug: 'basic',
  title: '基本结构',
  description: '四种经典页面骨架：上中下、顶部导航 + 侧栏、侧栏 + 顶部导航、侧栏贯穿。宽度靠宿主 class，内边距与背景靠 `styles.root`。',
  code,
  render,
}
