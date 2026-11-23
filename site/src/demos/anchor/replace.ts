import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, anchorStage, keepHashRoute, makeItems, scrollSections, statusLine} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: '1', href: '#anchor-replace-1', title: 'Part 1'},
  {key: '2', href: '#anchor-replace-2', title: 'Part 2'},
  {key: '3', href: '#anchor-replace-3', title: 'Part 3'},
]

const scroller = document.createElement('div')
scroller.className = 'anchor-scroll'
items.forEach((item, index) => {
  const section = document.createElement('div')
  section.id = item.href.slice(1)
  section.className = 'anchor-section'
  section.dataset.tone = String(index)
  section.textContent = item.title
  scroller.append(section)
})

const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.replace = true
  element.items = items
  element.getContainer = () => scroller
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})

const stage = document.createElement('div')
stage.className = 'anchor-stage'
stage.append(scroller, anchor)
return stage`

function render(): HTMLElement {
  const prefix = 'anchor-replace'
  const scroller = scrollSections(prefix, ['Part 1', 'Part 2', 'Part 3'])
  const anchor = anchorElement(makeItems(prefix, ['Part 1', 'Part 2', 'Part 3']), {
    container: scroller,
    replace: true,
  })
  keepHashRoute(anchor)
  const wrapper = document.createElement('div')
  wrapper.append(
    anchorStage(scroller, anchor),
    statusLine('`replace=true` 已接收；demo 拦截了 history 写入，避免 replaceState 改掉站点 hash 路由。'),
  )
  return wrapper
}

export const replaceAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'replace',
  title: '替换历史',
  description: '`replace` 控制组件写 history 的方法（`replaceState`）；站点是 hash 路由，demo 只验证 prop 通路，不实际改写 URL。',
  code,
  render,
}
