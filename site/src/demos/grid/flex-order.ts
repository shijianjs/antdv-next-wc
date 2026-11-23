import type {DemoDefinition} from '../../docs/demo/types'
import {col, divider, row, stack} from './shared'
import './grid-demo.css'

const code = `const col = (text, span, order, responsive) => {
  const element = create('antdwc-col', node => {
    node.span = span
    node.order = order
    if (responsive) {
      node.xs = {order: responsive[0]}
      node.sm = {order: responsive[1]}
      node.md = {order: responsive[2]}
      node.lg = {order: responsive[3]}
    }
    node.append(create('div', box => {
      box.className = 'grid-box'
      box.append(text)
    }))
  })
  return element
}

const makeRow = (...cols) => create('antdwc-row', element => {
  element.className = 'grid-row-tinted'
  element.append(...cols)
})

const divider = text => create('antdwc-divider', node => {
  node.titlePlacement = 'left'
  node.append(text)
})

const stack = create('div', node => {
  node.className = 'grid-stack'
})

stack.append(
  divider('Normal'),
  makeRow(
    col('1 col-order-4', 6, 4),
    col('2 col-order-3', 6, 3),
    col('3 col-order-2', 6, 2),
    col('4 col-order-1', 6, 1),
  ),
  divider('Responsive'),
  makeRow(
    col('1 col-order-responsive', 6, 0, [1, 2, 3, 4]),
    col('2 col-order-responsive', 6, 0, [2, 1, 4, 3]),
    col('3 col-order-responsive', 6, 0, [3, 4, 2, 1]),
    col('4 col-order-responsive', 6, 0, [4, 3, 1, 2]),
  ),
)

return stack`

function render(): HTMLElement {
  const responsive = [
    [1, 2, 3, 4],
    [2, 1, 4, 3],
    [3, 4, 2, 1],
    [4, 3, 1, 2],
  ]

  const normal = row([
    col('1 col-order-4', {span: 6, order: 4}),
    col('2 col-order-3', {span: 6, order: 3}),
    col('3 col-order-2', {span: 6, order: 2}),
    col('4 col-order-1', {span: 6, order: 1}),
  ])
  normal.className = 'grid-row-tinted'

  const responsiveRow = row(responsive.map((orders, index) => col(
    `${index + 1} col-order-responsive`,
    {span: 6, xs: {order: orders[0]!}, sm: {order: orders[1]!}, md: {order: orders[2]!}, lg: {order: orders[3]!}},
  )))
  responsiveRow.className = 'grid-row-tinted'

  return stack([divider('Normal'), normal, divider('Responsive'), responsiveRow])
}

export const flexOrderGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'flex-order',
  title: 'Flex 排序',
  description: '`order` 与响应式对象 `xs/sm/md/lg` 同时生效；当前 1440px 视口按 `lg` 排序。',
  code,
  render,
}
