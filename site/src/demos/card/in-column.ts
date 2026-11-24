import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const stage = create('div', element => { element.className = 'card-demo-stage' })
const row = create('antdwc-row', element => { element.gutter = 16 })
for (const index of [1, 2, 3]) {
  const col = create('antdwc-col', element => { element.span = 8 })
  const card = create('antdwc-card', element => {
    element.title = 'Card title'
    element.variant = 'borderless'
    element.append(create('div', line => { line.append('Card content') }))
  })
  col.append(card)
  row.append(col)
}
stage.append(row)
return stage`

export const inColumnCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'in-column',
  title: '栅格卡片',
  description: '三张无边框卡片按 8/8/8 栅格排列，用于系统概览页。',
  code,
  render: () => {
    const stage = create('div', (element) => {
      element.className = 'card-demo-stage'
    })
    const row = create('antdwc-row', (element) => {
      element.gutter = 16
    })
    for (let index = 0; index < 3; index += 1) {
      const col = create('antdwc-col', (element) => {
        element.span = 8
      })
      const card = create('antdwc-card', (element) => {
        element.title = 'Card title'
        element.variant = 'borderless'
        element.append(create('div', (line) => {
          line.append('Card content')
        }))
      })
      col.append(card)
      row.append(col)
    }
    stage.append(row)
    return stage
  },
}
