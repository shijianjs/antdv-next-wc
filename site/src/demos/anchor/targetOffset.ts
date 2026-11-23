import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, anchorStage, keepHashRoute, makeItems, scrollSections} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: '1', href: '#anchor-offset-1', title: 'Part 1'},
  {key: '2', href: '#anchor-offset-2', title: 'Part 2'},
  {key: '3', href: '#anchor-offset-3', title: 'Part 3'},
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
  element.targetOffset = 40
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

const band = document.createElement('div')
band.className = 'anchor-target-band'
band.textContent = 'Fixed Top Block · 40px'

const wrapper = document.createElement('div')
wrapper.className = 'anchor-target-stage'
wrapper.append(band, stage)
return wrapper`

function render(): HTMLElement {
  const prefix = 'anchor-offset'
  const scroller = scrollSections(prefix, ['Part 1', 'Part 2', 'Part 3'])
  const anchor = anchorElement(makeItems(prefix, ['Part 1', 'Part 2', 'Part 3']), {
    container: scroller,
    targetOffset: 40,
  })
  keepHashRoute(anchor)
  const band = document.createElement('div')
  band.className = 'anchor-target-band'
  band.textContent = 'Fixed Top Block · 40px'
  const wrapper = document.createElement('div')
  wrapper.className = 'anchor-target-stage'
  wrapper.append(band, anchorStage(scroller, anchor))
  return wrapper
}

export const targetOffsetAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'targetOffset',
  title: '目标偏移',
  description: '`targetOffset=40` 让目标段落停在滚动容器顶部下方 40px；原 demo 的视口固定头改为卡片内的示意条。',
  code,
  render,
}
