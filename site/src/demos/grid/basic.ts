import type {DemoDefinition} from '../../docs/demo/types'
import {col, row, stack} from './shared'
import './grid-demo.css'

const code = `const col = (text, span) => create('antdwc-col', element => {
  element.span = span
  element.append(create('div', node => {
    node.className = 'grid-box'
    node.append(text)
  }))
})

const makeRow = (...cols) => {
  const element = create('antdwc-row')
  element.append(...cols)
  return element
}

const stack = create('div', element => {
  element.className = 'grid-stack'
})

stack.append(
  makeRow(col('col', 24)),
  makeRow(col('col-12', 12), col('col-12', 12)),
  makeRow(col('col-8', 8), col('col-8', 8), col('col-8', 8)),
  makeRow(col('col-6', 6), col('col-6', 6), col('col-6', 6), col('col-6', 6)),
)

return stack`

function render(): HTMLElement {
  return stack([
    row([col('col', {span: 24})]),
    row([col('col-12', {span: 12}), col('col-12', {span: 12})]),
    row([col('col-8', {span: 8}), col('col-8', {span: 8}), col('col-8', {span: 8})]),
    row([col('col-6', {span: 6}), col('col-6', {span: 6}), col('col-6', {span: 6}), col('col-6', {span: 6})]),
  ])
}

export const basicGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'basic',
  title: '基础栅格',
  description: '24 栅格基础：`span` 从 24 到 6；`antdwc-col` 宿主是 `display:contents`，真正参与 flex 的是 shadow 内的 `.ant-col`。',
  code,
  render,
}
