import type {DemoDefinition} from '../../docs/demo/types'
import {col, divider, row, stack} from './shared'
import './grid-demo.css'

const code = `const col = (title, responsive) => create('antdwc-col', element => {
  element.xs = responsive.xs
  element.sm = responsive.sm
  element.md = responsive.md
  element.lg = responsive.lg
  element.xl = responsive.xl
  element.xxl = responsive.xxl
  element.append(create('div', node => {
    node.className = 'grid-box'
    node.append(title)
  }))
})

const divider = text => create('antdwc-divider', node => {
  node.titlePlacement = 'left'
  node.append(text)
})

const stack = create('div', node => {
  node.className = 'grid-stack'
})

const makeRow = (title, cols) => {
  const element = create('antdwc-row')
  cols.forEach(item => {
    element.append(col(title, item))
  })
  return element
}

stack.append(
  divider('Percentage columns'),
  makeRow('Col', [
    {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12},
    {xs: 20, sm: 16, md: 12, lg: 8, xl: 4, xxl: 2},
    {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12},
  ]),
  divider('Fill rest'),
  makeRow('Col', [
    {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12},
    {xs: 20, sm: 16, md: 12, lg: 8, xl: 4, xxl: 2},
    {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12},
  ]),
  divider('Responsive more'),
  makeRow('Col', [
    {xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}},
    {xs: {span: 11, offset: 1}, lg: {span: 6, offset: 2}},
    {xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}},
  ]),
)

return stack`

function render(): HTMLElement {
  const spans = [
    {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12},
    {xs: 20, sm: 16, md: 12, lg: 8, xl: 4, xxl: 2},
    {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12},
  ]
  const offsets = [
    {xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}},
    {xs: {span: 11, offset: 1}, lg: {span: 6, offset: 2}},
    {xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}},
  ]

  const makeRow = (props: Array<Record<string, unknown>>): HTMLElement => row(
    props.map(item => col('Col', item as {xs: number})),
  )

  return stack([
    divider('Percentage columns'),
    makeRow(spans),
    divider('Responsive more'),
    makeRow(offsets),
  ])
}

export const responsiveFlexGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'responsive-flex',
  title: '响应式 Flex',
  description: '同一组 `Col` 在 `xs/sm/md/lg/xl/xxl` 上给出不同 span，并叠加响应式 offset。',
  code,
  render,
}
