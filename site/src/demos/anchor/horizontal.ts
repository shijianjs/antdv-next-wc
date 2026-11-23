import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, anchorStage, keepHashRoute, makeItems, scrollSections} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: '1', href: '#anchor-horizontal-1', title: 'Part 1'},
  {key: '2', href: '#anchor-horizontal-2', title: 'Part 2'},
  {key: '3', href: '#anchor-horizontal-3', title: 'Part 3'},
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
  element.direction = 'horizontal'
  element.items = items
  element.getContainer = () => scroller
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})

const stage = document.createElement('div')
stage.className = 'anchor-horizontal-stage'
stage.append(anchor, scroller)
return stage`

function render(): HTMLElement {
  const prefix = 'anchor-horizontal'
  const scroller = scrollSections(prefix, ['Part 1', 'Part 2', 'Part 3'])
  const anchor = anchorElement(makeItems(prefix, ['Part 1', 'Part 2', 'Part 3']), {
    container: scroller,
    direction: 'horizontal',
  })
  keepHashRoute(anchor)
  return anchorStage(scroller, anchor, 'anchor-horizontal-stage')
}

export const horizontalAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'horizontal',
  title: '横向锚点',
  description: '`direction="horizontal"` 把目录横排；同样由 `getContainer` 跟踪卡片内的滚动容器。',
  code,
  render,
}
