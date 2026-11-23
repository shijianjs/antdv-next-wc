import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, keepHashRoute, makeItems, statusLine} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: '1', href: '#anchor-onclick-1', title: 'Basic demo'},
  {key: '2', href: '#anchor-onclick-2', title: 'Static demo'},
  {key: '3', href: '#anchor-onclick-3', title: 'API'},
]

const status = document.createElement('div')
status.className = 'anchor-status'
status.textContent = '点击任意锚点，这里显示 onClick 收到的 link。'

const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.items = items
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  const link = Array.isArray(detail) ? detail[1] : null
  click?.preventDefault?.()
  status.textContent = 'onClick: ' + (link?.href ?? '(unknown)') + ' / ' + (link?.title ?? '')
})

const wrapper = document.createElement('div')
wrapper.append(anchor, status)
return wrapper`

function render(): HTMLElement {
  const status = statusLine('点击任意锚点，这里显示 onClick 收到的 link。')
  const anchor = anchorElement(makeItems('anchor-onclick', ['Basic demo', 'Static demo', 'API']))
  keepHashRoute(anchor)
  anchor.addEventListener('antdwc-click', event => {
    const detail = (event as CustomEvent).detail
    const link = Array.isArray(detail) ? detail[1] as {href?: string; title?: unknown} : null
    status.textContent = `onClick: ${link?.href ?? '(unknown)'} / ${String(link?.title ?? '')}`
  })
  const wrapper = document.createElement('div')
  wrapper.append(anchor, status)
  return wrapper
}

export const onClickAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'onClick',
  title: '点击事件',
  description: '`antdwc-click` 的 `detail` 是 `[MouseEvent, link]`；`preventDefault()` 阻止组件写 `history`，因此 demo 可滚动但不改站点 hash。',
  code,
  render,
}
