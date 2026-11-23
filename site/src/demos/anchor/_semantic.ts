import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, keepHashRoute, makeItems, statusLine} from './shared'
import './anchor-demo.css'

const code = `const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.classes = {
    root: 'demo-anchor-root',
    item: 'demo-anchor-item',
    itemTitle: 'demo-anchor-title',
    indicator: 'demo-anchor-indicator',
  }
  element.styles = {
    root: {padding: '8px 4px', backgroundColor: 'rgba(22, 119, 255, 0.04)', borderRadius: '8px'},
    item: {padding: '2px 8px', borderRadius: '6px'},
    itemTitle: {color: '#0958d9'},
    indicator: {backgroundColor: '#1677ff', width: '3px'},
  }
  element.items = [
    {
      key: 'api',
      href: '#anchor-semantic-1',
      title: 'API',
      children: [
        {key: 'props', href: '#anchor-semantic-1', title: 'Anchor Props'},
        {key: 'link', href: '#anchor-semantic-2', title: 'Link Props'},
      ],
    },
    {key: 'basic', href: '#anchor-semantic-3', title: 'Basic demo'},
    {key: 'static', href: '#anchor-semantic-4', title: 'Static demo'},
  ]
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})
return anchor`

function render(): HTMLElement {
  const prefix = 'anchor-semantic'
  const anchor = anchorElement(makeItems(prefix, ['API', 'Basic demo', 'Static demo'], [0]), {
    classes: {
      root: 'demo-anchor-root',
      item: 'demo-anchor-item',
      itemTitle: 'demo-anchor-title',
      indicator: 'demo-anchor-indicator',
    },
    styles: {
      root: {padding: '8px 4px', backgroundColor: 'rgba(22, 119, 255, 0.04)', borderRadius: '8px'},
      item: {padding: '2px 8px', borderRadius: '6px'},
      itemTitle: {color: '#0958d9'},
      indicator: {backgroundColor: '#1677ff', width: '3px'},
    },
  })
  keepHashRoute(anchor)
  const wrapper = document.createElement('div')
  wrapper.append(anchor, statusLine('语义节点：root / item / itemTitle / indicator；颜色只作用在 shadow 内的对应节点。'))
  return wrapper
}

export const semanticAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: '_semantic',
  title: '语义 DOM',
  description: '用 `classes` + `styles` 显式命中 root、item、itemTitle、indicator 四个语义节点；不是 ConfigProvider token 通路。',
  code,
  render,
}
