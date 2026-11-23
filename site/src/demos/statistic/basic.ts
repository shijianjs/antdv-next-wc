import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {cell, rowCode, rowOf} from './shared'

const code = `${rowCode}
const users = create('antdwc-statistic', element => {
  element.title = 'Active Users'
  element.value = 112893
})

const balance = create('antdwc-statistic', element => {
  element.title = 'Account Balance (CNY)'
  element.value = 112893
  element.precision = 2
})

const recharge = create('antdwc-button', element => {
  element.type = 'primary'
  element.className = 'statistic-recharge'
  element.append('Recharge')
})

const loading = create('antdwc-statistic', element => {
  element.title = 'Active Users'
  element.value = 112893
  element.loading = true
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    row(cell(12, users), cell(12, balance)),
    row(cell(12, recharge), cell(12, loading)),
  )
})`

function render(): HTMLElement {
  const users = create('antdwc-statistic', (element) => {
    element.title = 'Active Users'
    element.value = 112893
  })

  const balance = create('antdwc-statistic', (element) => {
    element.title = 'Account Balance (CNY)'
    element.value = 112893
    element.precision = 2
  })

  const recharge = create('antdwc-button', (element) => {
    element.type = 'primary'
    element.className = 'statistic-recharge'
    element.append('Recharge')
  })

  const loading = create('antdwc-statistic', (element) => {
    element.title = 'Active Users'
    element.value = 112893
    element.loading = true
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(rowOf(cell(12, users), cell(12, balance)), rowOf(cell(12, recharge), cell(12, loading)))
  })
}

export const basicStatisticDemo: DemoDefinition = {
  component: 'statistic',
  slug: 'basic',
  title: '基本',
  description: '`value` + `precision` 控制数值，`loading` 切换骨架占位；两列用 Row/Col 16px gutter。',
  code,
  render,
}
