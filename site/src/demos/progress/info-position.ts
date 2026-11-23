import type {DemoDefinition} from '../../docs/demo/types'
import {progress, stack} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

const inner = (percent, align, width, color) => progress({
  percent,
  percentPosition: {align, type: 'inner'},
  size: [width, 20],
  strokeColor: color,
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
  element.append(
    inner(0, 'center', 200, '#E6F4FF'),
    inner(10, 'center', 300),
    inner(50, 'start', 300, '#B7EB8F'),
    inner(60, 'end', 300, '#001342'),
    inner(100, 'center', 400),
    progress({percent: 60, percentPosition: {align: 'start', type: 'outer'}}),
    progress({percent: 100, percentPosition: {align: 'start', type: 'outer'}}),
    progress({percent: 60, percentPosition: {align: 'center', type: 'outer'}, size: 'small'}),
    progress({percent: 100, percentPosition: {align: 'center', type: 'outer'}}),
  )
})`

function render(): HTMLElement {
  const inner = (
    percent: number,
    align: 'start' | 'center' | 'end',
    width: number,
    color?: string,
  ) => progress({
    percent,
    percentPosition: {align, type: 'inner'},
    size: [width, 20],
    strokeColor: color,
  })

  return stack([
    inner(0, 'center', 200, '#E6F4FF'),
    inner(10, 'center', 300),
    inner(50, 'start', 300, '#B7EB8F'),
    inner(60, 'end', 300, '#001342'),
    inner(100, 'center', 400),
    progress({percent: 60, percentPosition: {align: 'start', type: 'outer'}}),
    progress({percent: 100, percentPosition: {align: 'start', type: 'outer'}}),
    progress({percent: 60, percentPosition: {align: 'center', type: 'outer'}, size: 'small'}),
    progress({percent: 100, percentPosition: {align: 'center', type: 'outer'}}),
  ])
}

export const infoPositionProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'info-position',
  title: '数值位置',
  description: '`percentPosition` 的 `type` 切换信息在轨道内 / 外，`align` 控制左中右；深色轨道上文字仍需可读。',
  code,
  render,
}
