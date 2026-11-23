import type {DemoDefinition} from '../../docs/demo/types'
import {col, row} from './shared'
import './grid-demo.css'

const code = `const col = (text, span, push, pull) => create('antdwc-col', element => {
  element.span = span
  element.push = push
  element.pull = pull
  element.append(create('div', node => {
    node.className = 'grid-box'
    node.append(text)
  }))
})

const row = create('antdwc-row')
row.append(
  col('col-18 col-push-6', 18, 6, 0),
  col('col-6 col-pull-18', 6, 0, 18),
)

return row`

function render(): HTMLElement {
  return row([
    col('col-18 col-push-6', {span: 18, push: 6}),
    col('col-6 col-pull-18', {span: 6, pull: 18}),
  ])
}

export const sortGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'sort',
  title: '栅格排序',
  description: '`push` 把元素向右推，`pull` 向左拉；这里 18 列右推 6、6 列左拉 18，视觉顺序互换。',
  code,
  render,
}
