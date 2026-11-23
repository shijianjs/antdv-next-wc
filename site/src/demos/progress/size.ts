import type {DemoDefinition} from '../../docs/demo/types'
import {flex, progress, row} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

const row = children => create('antdwc-flex', element => {
  element.wrap = true
  element.align = 'center'
  element.gap = 'small'
  element.className = 'progress-row'
  element.append(...children)
})

const lines = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack progress-size-lines'
})
lines.append(
  progress({percent: 50}),
  progress({percent: 50, size: 'small'}),
  progress({percent: 50, size: [300, 20]}),
)

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'progress-stack'
  element.append(
    lines,
    row([
      progress({type: 'circle', percent: 50}),
      progress({type: 'circle', percent: 50, size: 'small'}),
      progress({type: 'circle', percent: 50, size: 20}),
    ]),
    row([
      progress({type: 'dashboard', percent: 50}),
      progress({type: 'dashboard', percent: 50, size: 'small'}),
      progress({type: 'dashboard', percent: 50, size: 20}),
    ]),
    row([
      progress({steps: 3, percent: 50}),
      progress({steps: 3, percent: 50, size: 'small'}),
      progress({steps: 3, percent: 50, size: 20}),
      progress({steps: 3, percent: 50, size: [20, 30]}),
    ]),
  )
})`

function render(): HTMLElement {
  const lines = flex([
    progress({percent: 50}),
    progress({percent: 50, size: 'small'}),
    progress({percent: 50, size: [300, 20]}),
  ], {vertical: true, gap: 'small'}, 'progress-stack progress-size-lines')

  return flex([
    lines,
    row([
      progress({type: 'circle', percent: 50}),
      progress({type: 'circle', percent: 50, size: 'small'}),
      progress({type: 'circle', percent: 50, size: 20}),
    ]),
    row([
      progress({type: 'dashboard', percent: 50}),
      progress({type: 'dashboard', percent: 50, size: 'small'}),
      progress({type: 'dashboard', percent: 50, size: 20}),
    ]),
    row([
      progress({steps: 3, percent: 50}),
      progress({steps: 3, percent: 50, size: 'small'}),
      progress({steps: 3, percent: 50, size: 20}),
      progress({steps: 3, percent: 50, size: [20, 30]}),
    ]),
  ], {vertical: true, gap: 'medium'}, 'progress-stack')
}

export const sizeProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'size',
  title: '进度条尺寸',
  description: '`size` 支持 `small`、数字直径与 `[宽,高]` 数组；四组分别覆盖线性、圈形、仪表盘与步骤条。',
  code,
  render,
}
