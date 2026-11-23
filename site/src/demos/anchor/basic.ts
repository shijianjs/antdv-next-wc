import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, anchorStage, keepHashRoute, makeItems, scrollSections} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: 'part-1', href: '#anchor-basic-1', title: 'Part 1'},
  {key: 'part-2', href: '#anchor-basic-2', title: 'Part 2'},
  {key: 'part-3', href: '#anchor-basic-3', title: 'Part 3'},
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
  const prefix = 'anchor-basic'
  const scroller = scrollSections(prefix, ['Part 1', 'Part 2', 'Part 3'])
  const anchor = anchorElement(makeItems(prefix, ['Part 1', 'Part 2', 'Part 3']), {container: scroller})
  keepHashRoute(anchor)
  return anchorStage(scroller, anchor)
}

export const basicAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'basic',
  title: '基础锚点',
  description: '`items` 生成目录、`getContainer` 指向卡片里的真实滚动容器；`affix` 关闭，避免浮到视口。点击会滚动容器并拦截 history 写入，站点 hash 路由不受影响。',
  code,
  render,
}
