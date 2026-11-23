import type {DemoDefinition} from '../../docs/demo/types'
import {col, row} from './shared'
import './grid-demo.css'

const code = `const col = (responsive) => create('antdwc-col', element => {
  element.xs = responsive.xs
  element.lg = responsive.lg
  element.append(create('div', node => {
    node.className = 'grid-box'
    node.append('Col')
  }))
})

const row = create('antdwc-row')
row.append(
  col({xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}}),
  col({xs: {span: 11, offset: 1}, lg: {span: 6, offset: 2}}),
  col({xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}}),
)

return row`

function render(): HTMLElement {
  return row([
    col('Col', {xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}}),
    col('Col', {xs: {span: 11, offset: 1}, lg: {span: 6, offset: 2}}),
    col('Col', {xs: {span: 5, offset: 1}, lg: {span: 6, offset: 2}}),
  ])
}

export const responsiveMoreGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'responsive-more',
  title: '响应式更多',
  description: '`xs` / `lg` 里可以同时嵌 `span` 与 `offset`：`xs={6}` 等价于 `xs={{span: 6}}`。',
  code,
  render,
}
