import type {DemoDefinition} from '../../docs/demo/types'
import {col, row, stack} from './shared'
import './grid-demo.css'

const code = `const col = (text, span, offset) => create('antdwc-col', element => {
  element.span = span
  if (offset) element.offset = offset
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

const stack = create('div', node => {
  node.className = 'grid-stack'
})

stack.append(
  makeRow(col('col-8', 8), col('col-8', 8, 8)),
  makeRow(col('col-6 col-offset-6', 6, 6), col('col-6 col-offset-6', 6, 6)),
  makeRow(col('col-12 col-offset-6', 12, 6)),
)

return stack`

function render(): HTMLElement {
  return stack([
    row([col('col-8', {span: 8}), col('col-8', {span: 8, offset: 8})]),
    row([col('col-6 col-offset-6', {span: 6, offset: 6}), col('col-6 col-offset-6', {span: 6, offset: 6})]),
    row([col('col-12 col-offset-6', {span: 12, offset: 6})]),
  ])
}

export const offsetGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'offset',
  title: '栅格偏移',
  description: '`offset` 把列向右推 n 个栅格；三行覆盖 8+8、6+6（各偏移 6）、12 偏移 6。',
  code,
  render,
}
