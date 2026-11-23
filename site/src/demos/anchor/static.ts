import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, keepHashRoute, makeItems, statusLine} from './shared'
import './anchor-demo.css'

const code = `const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.items = [
    {key: '1', href: '#anchor-static-1', title: 'Basic demo'},
    {key: '2', href: '#anchor-static-2', title: 'Static demo'},
    {
      key: '3',
      href: '#anchor-static-3',
      title: 'API',
      children: [
        {key: '4', href: '#anchor-static-3', title: 'Anchor Props'},
        {key: '5', href: '#anchor-static-3', title: 'Link Props'},
      ],
    },
  ]
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})
return anchor`

function render(): HTMLElement {
  const anchor = anchorElement(makeItems('anchor-static', ['Basic demo', 'Static demo', 'API'], [2]))
  keepHashRoute(anchor)
  const wrapper = document.createElement('div')
  const note = document.createElement('div')
  note.className = 'anchor-static-note'
  note.textContent = '`affix=false`：目录跟随卡片排布，不随页面滚动固定。'
  wrapper.append(anchor, note, statusLine('静态目录不监听滚动，高亮保持在初始状态。'))
  return wrapper
}

export const staticAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'static',
  title: '静态锚点',
  description: '`affix=false` 时目录不浮动，状态也不随页面滚动变化；这里只验证静态结构、二级目录和语义样式。',
  code,
  render,
}
