import type {DemoDefinition} from '../../docs/demo/types'
import {col, divider, row, stack} from './shared'
import './grid-demo.css'

const justifications = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'] as const

const code = `const justifications = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly']

const divider = text => create('antdwc-divider', node => {
  node.titlePlacement = 'left'
  node.append(text)
})

const makeRow = justify => {
  const element = create('antdwc-row', node => {
    node.justify = justify
    node.className = 'grid-row-tinted'
  })
  for (let index = 1; index <= 4; index += 1) {
    element.append(create('antdwc-col', col => {
      col.span = 4
      col.append(create('div', box => {
        box.className = 'grid-box'
        box.append(String(index))
      }))
    }))
  }
  return element
}

const stack = create('div', node => {
  node.className = 'grid-stack'
})

justifications.forEach(justify => {
  stack.append(divider(justify), makeRow(justify))
})

return stack`

function render(): HTMLElement {
  return stack(justifications.flatMap(justify => {
    const element = row([
      col('1', {span: 4}),
      col('2', {span: 4}),
      col('3', {span: 4}),
      col('4', {span: 4}),
    ], {justify})
    element.className = 'grid-row-tinted'
    return [divider(justify), element]
  }))
}

export const flexGridDemo: DemoDefinition = {
  component: 'grid',
  slug: 'flex',
  title: 'Flex 布局',
  description: '六种 `justify` 一次性对照：start / center / end / space-between / space-around / space-evenly。',
  code,
  render,
}
