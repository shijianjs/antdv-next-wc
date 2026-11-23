import type {DemoDefinition} from '../../docs/demo/types'
import {anchorElement, keepHashRoute, makeItems, statusLine} from './shared'
import './anchor-demo.css'

const code = `const anchor = create('antdwc-anchor', element => {
  element.affix = false
  element.items = [
    {key: '1', href: '#anchor-highlight-1', title: 'Basic demo'},
    {key: '2', href: '#anchor-highlight-2', title: 'Static demo'},
    {key: '3', href: '#anchor-highlight-3', title: 'API'},
  ]
  element.getCurrentAnchor = () => '#anchor-highlight-2'
})
anchor.addEventListener('antdwc-click', event => {
  const detail = event.detail
  const click = Array.isArray(detail) ? detail[0] : detail
  click?.preventDefault?.()
})
return anchor`

function render(): HTMLElement {
  const prefix = 'anchor-highlight'
  const anchor = anchorElement(makeItems(prefix, ['Basic demo', 'Static demo', 'API']), {
    getCurrentAnchor: () => `#${prefix}-2`,
  })
  keepHashRoute(anchor)
  const wrapper = document.createElement('div')
  wrapper.append(
    anchor,
    statusLine('`getCurrentAnchor` 固定返回第二项，所以高亮不跟随滚动。'),
  )
  return wrapper
}

export const customizeHighlightAnchorDemo: DemoDefinition = {
  component: 'anchor',
  slug: 'customizeHighlight',
  title: '自定义高亮',
  description: '`getCurrentAnchor` 是函数 prop：通过元素属性赋值，返回固定 href 时目录高亮不随滚动改变。',
  code,
  render,
}
