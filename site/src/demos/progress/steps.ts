import type {DemoDefinition} from '../../docs/demo/types'
import {progress, stack} from './shared'
import './progress-demo.css'

const code = `const green = ['#52c41a', '#73d13d', '#389e0d']
const red = ['#ff4d4f', '#ff7875', '#d9363e']

const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
  element.append(
    progress({percent: 50, steps: 3}),
    progress({percent: 30, steps: 5}),
    progress({percent: 100, steps: 5, size: 'small', strokeColor: '#389e0d'}),
    progress({percent: 60, steps: 5, strokeColor: ['#389e0d', '#389e0d', '#ff4d4f']}),
  )
})`

function render(): HTMLElement {
  const green = ['#52c41a', '#73d13d', '#389e0d']
  const red = ['#ff4d4f', '#ff7875', '#d9363e']

  return stack([
    progress({percent: 50, steps: 3}),
    progress({percent: 30, steps: 5}),
    progress({percent: 100, steps: 5, size: 'small', strokeColor: '#389e0d'}),
    progress({percent: 60, steps: 5, strokeColor: ['#389e0d', '#389e0d', '#ff4d4f']}),
  ])
}

export const stepsProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'steps',
  title: '步骤进度条',
  description: '`steps` 把轨道切成离散段；`strokeColor` 传数组时逐段着色，第三段故意用红色标出未完成。',
  code,
  render,
}
