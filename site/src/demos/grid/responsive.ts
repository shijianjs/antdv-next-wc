import type {DemoDefinition} from '../../docs/demo/types'
import {col, row} from './shared'
import './grid-demo.css'

const code = `const col = (responsive) => create('antdwc-col', element => {
  Object.assign(element, responsive)
  element.append(create('div', node => {
    node.className = 'grid-box'
    node.append('Col')
  }))
})

const row = create('antdwc-row')
row.append(
  col({xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12}),
  col({xs: 20, sm: 16, md: 12, lg: 8, xl: 4, xxl: 2}),
  col({xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12}),
)

return row`

function render(): HTMLElement {
  return row([
    col('Col', {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12}),
    col('Col', {xs: 20, sm: 16, md: 12, lg: 8, xl: 4, xxl: 2}),
    col('Col', {xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12}),
  ])
}

export const responsiveGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'responsive',
  title: '响应式栅格',
  description: '七个断点 `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`，在 1440px 视口按 `xl` 取 10/4/10。换窗口宽度即可看到重排。',
  code,
  render,
}
