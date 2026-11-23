import type {DemoDefinition} from '../../docs/demo/types'
import {col, divider, row, stack} from './shared'
import './grid-demo.css'

const heights = [100, 50, 120, 80]

function makeRow(justify: string, align: string): HTMLElement {
  return row(heights.map((height, index) => col(`col-4`, {span: 4}, `grid-box height-${height}`)), {
    justify: justify as 'center',
    align: align as 'top',
  })
}

const code = `const heights = [100, 50, 120, 80]

const makeRow = (justify, align) => {
  const element = create('antdwc-row', node => {
    node.justify = justify
    node.align = align
    node.className = 'grid-row-tinted'
  })
  heights.forEach(height => {
    element.append(create('antdwc-col', col => {
      col.span = 4
      col.append(create('div', node => {
        node.className = 'grid-box height-' + height
        node.append('col-4')
      }))
    }))
  })
  return element
}

const divider = text => create('antdwc-divider', node => {
  node.titlePlacement = 'left'
  node.append(text)
})

const stack = create('div', node => {
  node.className = 'grid-stack'
})

stack.append(
  divider('Align Top'),
  makeRow('center', 'top'),
  divider('Align Middle'),
  makeRow('space-around', 'middle'),
  divider('Align Bottom'),
  makeRow('space-between', 'bottom'),
)

return stack`

function render(): HTMLElement {
  const topRow = makeRow('center', 'top')
  topRow.className = 'grid-row-tinted'
  const middleRow = makeRow('space-around', 'middle')
  middleRow.className = 'grid-row-tinted'
  const bottomRow = makeRow('space-between', 'bottom')
  bottomRow.className = 'grid-row-tinted'

  return stack([
    divider('Align Top'),
    topRow,
    divider('Align Middle'),
    middleRow,
    divider('Align Bottom'),
    bottomRow,
  ])
}

export const flexAlignGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'flex-align',
  title: 'Flex 对齐',
  description: '`justify` 与 `align` 直接映射到 inner `.ant-row` 的 flex 对齐；列高分别 100/50/120/80px。',
  code,
  render,
}
