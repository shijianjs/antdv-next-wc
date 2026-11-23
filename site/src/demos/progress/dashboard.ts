import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {caption, flex, note, progress} from './shared'
import './progress-demo.css'

const code = `let gapDegree = 50
let gapPlacement = 'bottom'

const gauge = create('antdwc-progress', element => {
  element.type = 'dashboard'
  element.percent = 30
  element.gapDegree = gapDegree
  element.gapPlacement = gapPlacement
})

const degreeLabel = document.createElement('span')
degreeLabel.className = 'progress-control-label'
degreeLabel.textContent = 'gapDegree'

const degree = create('antdwc-segmented', element => {
  element.options = [
    {label: 50, value: 50},
    {label: 100, value: 100},
  ]
  element.value = gapDegree
})
degree.addEventListener('antdwc-change', event => {
  gapDegree = event.detail
  gauge.gapDegree = gapDegree
})

const placementLabel = document.createElement('span')
placementLabel.className = 'progress-control-label'
placementLabel.textContent = 'gapPlacement'

const placement = create('antdwc-segmented', element => {
  element.options = [
    {label: 'start', value: 'start'},
    {label: 'end', value: 'end'},
    {label: 'top', value: 'top'},
    {label: 'bottom', value: 'bottom'},
  ]
  element.value = gapPlacement
})
placement.addEventListener('antdwc-change', event => {
  gapPlacement = event.detail
  gauge.gapPlacement = gapPlacement
})

const controls = document.createElement('div')
controls.className = 'progress-controls'
controls.append(degreeLabel, degree, placementLabel, placement)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.className = 'progress-stack'
})
stack.append(controls, gauge)
return stack`

function render(): HTMLElement {
  let gapDegree = 50
  let gapPlacement: 'start' | 'end' | 'top' | 'bottom' = 'bottom'
  const gauge = progress({type: 'dashboard', percent: 30, gapDegree, gapPlacement})

  const degreeLabel = caption('gapDegree')
  degreeLabel.className = 'progress-control-label'
  const degree = create('antdwc-segmented', element => {
    element.options = [{label: 50, value: 50}, {label: 100, value: 100}]
    element.value = gapDegree
  })
  degree.addEventListener('antdwc-change', event => {
    gapDegree = (event as CustomEvent).detail as number
    gauge.gapDegree = gapDegree
  })

  const placementLabel = caption('gapPlacement')
  placementLabel.className = 'progress-control-label'
  const placement = create('antdwc-segmented', element => {
    element.options = [
      {label: 'start', value: 'start'},
      {label: 'end', value: 'end'},
      {label: 'top', value: 'top'},
      {label: 'bottom', value: 'bottom'},
    ]
    element.value = gapPlacement
  })
  placement.addEventListener('antdwc-change', event => {
    gapPlacement = (event as CustomEvent).detail as typeof gapPlacement
    gauge.gapPlacement = gapPlacement
  })

  const controls = document.createElement('div')
  controls.className = 'progress-controls'
  controls.append(degreeLabel, degree, placementLabel, placement)

  return flex([controls, gauge, note('切换分段后仪表盘缺口与位置同步更新。')], {vertical: true, gap: 'large'}, 'progress-stack')
}

export const dashboardProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'dashboard',
  title: '仪表盘',
  description: '`gapDegree` 控制缺口角度，`gapPlacement` 控制缺口方位；两个 Segmented 的 change 都直接写回 Progress 属性。',
  code,
  render,
}
