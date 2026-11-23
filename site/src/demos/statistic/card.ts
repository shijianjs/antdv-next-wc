import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {cell, rowCode, rowOf} from './shared'

const code = `${rowCode}
const active = create('antdwc-statistic', element => {
  element.title = 'Active'
  element.value = 11.28
  element.precision = 2
  element.suffix = '%'
  element.styles = {content: {color: '#3f8600'}}
  element.append(slot('prefix', '↑'))
})

const idle = create('antdwc-statistic', element => {
  element.title = 'Idle'
  element.value = 9.3
  element.precision = 2
  element.suffix = '%'
  element.styles = {content: {color: '#cf1322'}}
  element.append(slot('prefix', '↓'))
})

const card = (...children) => create('antdwc-card', element => {
  element.variant = 'borderless'
  element.append(...children)
})

return row(
  cell(12, card(active)),
  cell(12, card(idle)),
)`

function render(): HTMLElement {
  const active = create('antdwc-statistic', (element) => {
    element.title = 'Active'
    element.value = 11.28
    element.precision = 2
    element.suffix = '%'
    element.styles = {content: {color: '#3f8600'}}
    element.append(slot('prefix', '↑'))
  })

  const idle = create('antdwc-statistic', (element) => {
    element.title = 'Idle'
    element.value = 9.3
    element.precision = 2
    element.suffix = '%'
    element.styles = {content: {color: '#cf1322'}}
    element.append(slot('prefix', '↓'))
  })

  const card = (...children: HTMLElement[]): HTMLElement =>
    create('antdwc-card', (element) => {
      element.variant = 'borderless'
      element.append(...children)
    })

  return rowOf(cell(12, card(active)), cell(12, card(idle)))
}

export const cardStatisticDemo: DemoDefinition = {
  component: 'statistic',
  slug: 'card',
  title: '在卡片中使用',
  description: '`variant="borderless"` 的 Card 包住 Statistic，`styles.content` 直接给数值着色。',
  code,
  render,
}
