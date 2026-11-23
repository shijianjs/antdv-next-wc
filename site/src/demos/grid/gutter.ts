import type {DemoDefinition} from '../../docs/demo/types'
import {col, divider, row, stack} from './shared'
import './grid-demo.css'

const gap = (count: number): HTMLElement[] => Array.from({length: count}, () => col('col-6', {span: 6}))

const code = `const col = () => create('antdwc-col', element => {
  element.span = 6
  element.append(create('div', node => {
    node.className = 'grid-box'
    node.append('col-6')
  }))
})

const makeRow = gutter => {
  const element = create('antdwc-row', node => {
    node.gutter = gutter
  })
  for (let index = 0; index < (Array.isArray(gutter) ? 8 : 4); index += 1) {
    element.append(col())
  }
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
  divider('Horizontal'),
  makeRow(16),
  divider('Responsive'),
  makeRow({xs: 8, sm: 16, md: 24, lg: 32}),
  divider('Vertical'),
  makeRow([16, 24]),
)

return stack`

function render(): HTMLElement {
  return stack([
    divider('Horizontal'),
    row(gap(4), {gutter: 16}),
    divider('Responsive'),
    row(gap(4), {gutter: {xs: 8, sm: 16, md: 24, lg: 32}}),
    divider('Vertical'),
    row(gap(8), {gutter: [16, 24]}),
  ])
}

export const gutterGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'gutter',
  title: '栅格间距',
  description: '`gutter` 支持数字、响应式对象与 `[水平, 垂直]` 数组；垂直间距在同一行里换行后生效。',
  code,
  render,
}
