import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, keepHashRoute, makeItems, statusLine} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: '1', href: '#anchor-style-1', title: 'Part 1'},
  {key: '2', href: '#anchor-style-2', title: 'Part 2'},
  {key: '3', href: '#anchor-style-3', title: 'Part 3'},
]

const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.items = items
  element.classes = {
    root: 'demo-anchor-root',
    item: 'demo-anchor-item',
    itemTitle: 'demo-anchor-title',
    indicator: 'demo-anchor-indicator',
  }
  element.styles = info => info.props.direction === 'vertical'
    ? {
        root: {
          backgroundColor: 'rgba(255, 251, 230, 0.55)',
          border: '1px solid #f0e6b2',
          borderRadius: '8px',
          padding: '8px 4px',
        },
        itemTitle: {color: '#ad6800'},
      }
    : {}
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})
return anchor`

function render(): HTMLElement {
  const prefix = 'anchor-style'
  const anchor = anchorElement(makeItems(prefix, ['Part 1', 'Part 2', 'Part 3']), {
    classes: {
      root: 'demo-anchor-root',
      item: 'demo-anchor-item',
      itemTitle: 'demo-anchor-title',
      indicator: 'demo-anchor-indicator',
    },
    styles: info => info?.props?.direction === 'vertical'
      ? {
          root: {
            backgroundColor: 'rgba(255, 251, 230, 0.55)',
            border: '1px solid #f0e6b2',
            borderRadius: '8px',
            padding: '8px 4px',
          },
          itemTitle: {color: '#ad6800'},
        }
      : {},
  })
  keepHashRoute(anchor)
  const wrapper = document.createElement('div')
  const note = document.createElement('div')
  note.className = 'anchor-static-note'
  note.textContent = '`classes` 名落在 shadow root 内，页面 CSS 跨不过去；本 demo 用 `styles` 对象/函数直接命中 shadow 内的语义节点。'
  wrapper.append(anchor, note, statusLine('`styles` 以函数形式传入：`direction=vertical` 时返回暖色底与标题色。'))
  return wrapper
}

export const styleClassAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'style-class',
  title: '语义样式',
  description: '`classes` / `styles` 均支持对象或函数；跨 shadow 的静态 CSS 不生效，因此视觉用 `styles` 函数复刻上游暖色目录。',
  code,
  render,
}
