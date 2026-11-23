import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {caption, flex, progress, row} from './shared'
import './progress-demo.css'

const code = `let count = 5
let gap = 7

const circle = create('antdwc-progress', element => {
  element.type = 'circle'
  element.percent = 100
  element.railColor = 'rgba(0, 0, 0, 0.06)'
  element.strokeWidth = 20
  element.steps = {count, gap}
})

const update = () => {
  circle.steps = {count, gap}
}

const countLabel = document.createElement('span')
countLabel.className = 'progress-control-label'
countLabel.textContent = 'Custom count'

const countSlider = create('antdwc-slider', element => {
  element.value = count
  element.min = 2
  element.max = 10
})
countSlider.addEventListener('antdwc-change', event => {
  count = event.detail
  update()
})

const gapLabel = document.createElement('span')
gapLabel.className = 'progress-control-label'
gapLabel.textContent = 'Custom gap'

const gapSlider = create('antdwc-slider', element => {
  element.value = gap
  element.step = 4
  element.min = 0
  element.max = 40
})
gapSlider.addEventListener('antdwc-change', event => {
  gap = event.detail
  update()
})

const controls = document.createElement('div')
controls.className = 'progress-controls'
controls.append(countLabel, countSlider, gapLabel, gapSlider)

const dashboard = create('antdwc-progress', element => {
  element.type = 'dashboard'
  element.steps = 8
  element.percent = 50
  element.railColor = 'rgba(0, 0, 0, 0.06)'
  element.strokeWidth = 20
})

const circles = create('antdwc-flex', element => {
  element.gap = 'medium'
  element.wrap = true
  element.align = 'center'
  element.className = 'progress-row'
})
circles.append(dashboard, circle)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
})
stack.append(controls, circles)
return stack`

function render(): HTMLElement {
  let count = 5
  let gap = 7
  const circle = progress({
    type: 'circle',
    percent: 100,
    railColor: 'rgba(0, 0, 0, 0.06)',
    strokeWidth: 20,
    steps: {count, gap},
  })
  const update = () => {
    circle.steps = {count, gap}
  }

  const countLabel = caption('Custom count')
  countLabel.className = 'progress-control-label'
  const countSlider = create('antdwc-slider', element => {
    element.value = count
    element.min = 2
    element.max = 10
  })
  countSlider.addEventListener('antdwc-change', event => {
    count = (event as CustomEvent).detail as number
    update()
  })

  const gapLabel = caption('Custom gap')
  gapLabel.className = 'progress-control-label'
  const gapSlider = create('antdwc-slider', element => {
    element.value = gap
    element.step = 4
    element.min = 0
    element.max = 40
  })
  gapSlider.addEventListener('antdwc-change', event => {
    gap = (event as CustomEvent).detail as number
    update()
  })

  const controls = document.createElement('div')
  controls.className = 'progress-controls'
  controls.append(countLabel, countSlider, gapLabel, gapSlider)

  const dashboard = progress({
    type: 'dashboard',
    steps: 8,
    percent: 50,
    railColor: 'rgba(0, 0, 0, 0.06)',
    strokeWidth: 20,
  })

  return flex([controls, row([dashboard, circle])], {vertical: true, gap: 'small'}, 'progress-stack')
}

export const circleStepsProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'circle-steps',
  title: '步骤进度圈',
  description: '`steps={count,gap}` 同时控制段数与间隔；两个 Slider 的 change 直接重算 Progress 的 `steps` 对象。',
  code,
  render,
}
