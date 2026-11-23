import type {DemoDefinition} from '../../docs/demo/types'
import {col, divider, row, stack} from './shared'
import './grid-demo.css'

const className = 'grid-flex-col'

const code = `const col = (text, flex, className) => create('antdwc-col', element => {
  element.flex = flex
  element.append(create('div', node => {
    node.className = className || 'grid-flex-col'
    node.append(text)
  }))
})

const makeRow = (wrap, ...cols) => create('antdwc-row', element => {
  if (wrap === false) element.wrap = false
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
  divider('Percentage columns'),
  makeRow(null, col('2 / 5', 2), col('3 / 5', 3)),
  divider('Fill rest'),
  makeRow(null, col('100px', '100px'), col('Fill Rest', 'auto')),
  divider('Raw flex style'),
  makeRow(null, col('1 1 200px', '1 1 200px'), col('0 1 300px', '0 1 300px')),
  makeRow(false, col('none', 'none', 'grid-flex-none'), col('auto with no-wrap', 'auto')),
)

return stack`

function render(): HTMLElement {
  return stack([
    divider('Percentage columns'),
    row([col('2 / 5', {flex: 2}, className), col('3 / 5', {flex: 3}, className)]),
    divider('Fill rest'),
    row([col('100px', {flex: '100px'}, className), col('Fill Rest', {flex: 'auto'}, className)]),
    divider('Raw flex style'),
    row([
      col('1 1 200px', {flex: '1 1 200px'}, className),
      col('0 1 300px', {flex: '0 1 300px'}, className),
    ]),
    row([
      col('none', {flex: 'none'}, 'grid-flex-none'),
      col('auto with no-wrap', {flex: 'auto'}, className),
    ], {wrap: false}),
  ])
}

export const flexStretchGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'flex-stretch',
  title: 'Flex 填充',
  description: '`flex` 支持数字权重、固定像素、`auto`、原始 `1 1 200px` 与 `none`；最后一行 `wrap=false`。',
  code,
  render,
}
