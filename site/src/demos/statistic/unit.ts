import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {cell, rowCode, rowOf} from './shared'
import './statistic-demo.css'

const code = `${rowCode}
const feedback = create('antdwc-statistic', element => {
  element.title = 'Feedback'
  element.value = 1128
  element.append(slot('prefix', '👍'))
})

const unmerged = create('antdwc-statistic', element => {
  element.title = 'Unmerged'
  element.value = 93
  element.suffix = '/ 100'
})

return row(cell(12, feedback), cell(12, unmerged))`

function render(): HTMLElement {
  const feedback = create('antdwc-statistic', (element) => {
    element.title = 'Feedback'
    element.value = 1128
    element.append(slot('prefix', '👍'))
  })

  const unmerged = create('antdwc-statistic', (element) => {
    element.title = 'Unmerged'
    element.value = 93
    element.suffix = '/ 100'
  })

  return rowOf(cell(12, feedback), cell(12, unmerged))
}

export const unitStatisticDemo: DemoDefinition = {
  component: 'statistic',
  slug: 'unit',
  title: '单位',
  description: '`prefix` 是命名插槽（图标包未包装，字符占位），`suffix` 是普通字符串 prop。',
  code,
  render,
}
