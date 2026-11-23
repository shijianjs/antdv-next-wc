import type {DemoDefinition} from '../../docs/demo/types'
import {progress, row, stack} from './shared'
import './progress-demo.css'

const code = `const twoColors = {'0%': '#108ee9', '100%': '#87d068'}
const conicColors = {'0%': '#87d068', '50%': '#ffe58f', '100%': '#ffccc7'}

const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'progress-stack'
  element.append(
    progress({percent: 99.9, strokeColor: twoColors}),
    progress({percent: 50, status: 'active', strokeColor: {from: '#108ee9', to: '#87d068'}}),
    create('antdwc-flex', first => {
      first.gap = 'small'
      first.wrap = true
      first.className = 'progress-row'
      first.append(
        progress({type: 'circle', percent: 90, strokeColor: twoColors}),
        progress({type: 'circle', percent: 100, strokeColor: twoColors}),
        progress({type: 'circle', percent: 93, strokeColor: conicColors}),
      )
    }),
    create('antdwc-flex', second => {
      second.gap = 'small'
      second.wrap = true
      second.className = 'progress-row'
      second.append(
        progress({type: 'dashboard', percent: 90, strokeColor: twoColors}),
        progress({type: 'dashboard', percent: 100, strokeColor: twoColors}),
        progress({type: 'dashboard', percent: 93, strokeColor: conicColors}),
      )
    }),
  )
})`

function render(): HTMLElement {
  const twoColors = {'0%': '#108ee9', '100%': '#87d068'}
  const conicColors = {'0%': '#87d068', '50%': '#ffe58f', '100%': '#ffccc7'}

  return stack([
    progress({percent: 99.9, strokeColor: twoColors}),
    progress({percent: 50, status: 'active', strokeColor: {from: '#108ee9', to: '#87d068'}}),
    row([
      progress({type: 'circle', percent: 90, strokeColor: twoColors}),
      progress({type: 'circle', percent: 100, strokeColor: twoColors}),
      progress({type: 'circle', percent: 93, strokeColor: conicColors}),
    ]),
    row([
      progress({type: 'dashboard', percent: 90, strokeColor: twoColors}),
      progress({type: 'dashboard', percent: 100, strokeColor: twoColors}),
      progress({type: 'dashboard', percent: 93, strokeColor: conicColors}),
    ]),
  ])
}

export const gradientLineProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'gradient-line',
  title: '渐变色进度',
  description: '`strokeColor` 支持渐变对象和 `{from,to}`；圈形与仪表盘设渐变时 `strokeLinecap` 不生效。',
  code,
  render,
}
