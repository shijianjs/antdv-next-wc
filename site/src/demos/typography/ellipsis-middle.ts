import type {DemoDefinition} from '../../docs/demo/types'
import {text} from './shared'
import './typography-demo.css'

const sentence = 'In the process of internal desktop applications development, many different design specs and implementations would be involved, which might cause designers and developers difficulties and duplication and reduce the efficiency of development.'
const suffix = sentence.slice(-12).trim()
const start = sentence.slice(0, -12)

const code = `const sentence = ${JSON.stringify(sentence)}
const suffix = sentence.slice(-12).trim()
const start = sentence.slice(0, -12)

return create('antdwc-typography-text', element => {
  element.styles = {root: {display: 'inline-block', maxWidth: '100%'}}
  element.ellipsis = {suffix}
  element.append(start)
})`

function render(): HTMLElement {
  return text(start, {
    styles: {root: {display: 'inline-block', maxWidth: '100%'}},
    ellipsis: {suffix},
  })
}

export const ellipsisMiddleTypographyDemo: DemoDefinition = {
  component: 'typography',
  slug: 'ellipsis-middle',
  title: '中间省略',
  description: '`ellipsis.suffix` 保留末尾 12 个字符；宿主用 `styles.root` 设 `inline-block` 与 `max-width:100%`，否则 inline 宿主上的 max-width 不生效。',
  code,
  render,
}
