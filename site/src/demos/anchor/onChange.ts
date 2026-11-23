import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, anchorStage, keepHashRoute, makeItems, scrollSections, statusLine} from './shared'
import './anchor-demo.css'

const code = `const items = [
  {key: '1', href: '#anchor-change-1', title: 'Basic demo'},
  {key: '2', href: '#anchor-change-2', title: 'Static demo'},
  {key: '3', href: '#anchor-change-3', title: 'API'},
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

const status = document.createElement('div')
status.className = 'anchor-status'
status.textContent = 'change 事件尚未触发。'

const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.items = items
  element.getContainer = () => scroller
})
anchor.addEventListener('antdwc-change', event => {
  status.textContent = 'change: ' + String(event.detail)
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})

const stage = document.createElement('div')
stage.className = 'anchor-stage'
stage.append(scroller, anchor)

const wrapper = document.createElement('div')
wrapper.append(stage, status)
return wrapper`

function render(): HTMLElement {
  const prefix = 'anchor-change'
  const scroller = scrollSections(prefix, ['Basic demo', 'Static demo', 'API'])
  const status = statusLine('change 事件尚未触发。')
  const anchor = anchorElement(makeItems(prefix, ['Basic demo', 'Static demo', 'API']), {container: scroller})
  keepHashRoute(anchor)
  anchor.addEventListener('antdwc-change', event => {
    status.textContent = `change: ${String((event as CustomEvent).detail)}`
  })
  const wrapper = document.createElement('div')
  wrapper.append(anchorStage(scroller, anchor), status)
  return wrapper
}

export const onChangeAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'onChange',
  title: '锚点变化',
  description: '滚动或点击时组件 emit `change`，宿主侧收到的是 `antdwc-change`，`detail` 为当前 active href。',
  code,
  render,
}
