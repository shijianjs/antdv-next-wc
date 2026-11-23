import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {caption, flex, progress} from './shared'
import './progress-demo.css'

const code = `let type = 'line'
let gradient = false

const colorMap = {'0%': '#108ee9', '100%': '#87d068'}

const bar = create('antdwc-progress', element => {
  element.percent = 80
  element.type = 'line'
  element.classes = {
    root: 'demo-progress-root',
    body: 'demo-progress-body',
    rail: 'demo-progress-rail',
    track: 'demo-progress-track',
    indicator: 'demo-progress-indicator',
  }
  element.styles = {
    root: {width: '100%'},
    rail: {borderRadius: 8},
    indicator: {fontWeight: 600},
  }
})

const apply = () => {
  bar.percent = 80
  bar.type = type === 'steps' ? 'line' : type
  bar.steps = type === 'steps' ? 5 : undefined
  bar.strokeColor = gradient ? colorMap : undefined
  bar.styles = {
    root: {width: '100%'},
    track: gradient ? {backgroundImage: 'linear-gradient(to right, #108ee9, #87d068)'} : {},
    rail: {borderRadius: 8},
    indicator: {fontWeight: 600},
  }
}

const segmented = create('antdwc-segmented', element => {
  element.options = ['line', 'steps', 'circle', 'dashboard']
  element.value = type
})
segmented.addEventListener('antdwc-change', event => {
  type = event.detail
  apply()
})

const toggle = create('antdwc-switch', element => {
  element.checked = gradient
})
toggle.addEventListener('antdwc-change', event => {
  gradient = event.detail
  apply()
})

const controls = document.createElement('div')
controls.className = 'progress-controls'
controls.append(segmented, toggle)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.align = 'center'
  element.className = 'progress-stack'
  element.append(controls, bar)
})
apply()
return stack`

function render(): HTMLElement {
  let type: 'line' | 'steps' | 'circle' | 'dashboard' = 'line'
  let gradient = false
  const colorMap = {'0%': '#108ee9', '100%': '#87d068'}

  const bar = progress({
    percent: 80,
    type: 'line',
    classes: {
      root: 'demo-progress-root',
      body: 'demo-progress-body',
      rail: 'demo-progress-rail',
      track: 'demo-progress-track',
      indicator: 'demo-progress-indicator',
    },
    styles: {
      root: {width: '100%'},
      rail: {borderRadius: 8},
      indicator: {fontWeight: 600},
    },
  })

  const apply = () => {
    bar.percent = 80
    bar.type = type === 'steps' ? 'line' : type
    bar.steps = type === 'steps' ? 5 : undefined
    bar.strokeColor = gradient ? colorMap : undefined
    bar.styles = {
      root: {width: '100%'},
      track: gradient ? {backgroundImage: 'linear-gradient(to right, #108ee9, #87d068)'} : {},
      rail: {borderRadius: 8},
      indicator: {fontWeight: 600},
    }
  }

  const segmented = create('antdwc-segmented', element => {
    element.options = ['line', 'steps', 'circle', 'dashboard']
    element.value = type
  })
  segmented.addEventListener('antdwc-change', event => {
    type = (event as CustomEvent).detail as typeof type
    apply()
  })

  const toggle = create('antdwc-switch', element => {
    element.checked = gradient
  })
  toggle.addEventListener('antdwc-change', event => {
    gradient = Boolean((event as CustomEvent).detail)
    apply()
  })

  const controls = document.createElement('div')
  controls.className = 'progress-controls'
  controls.append(segmented, toggle, caption('Gradient'))

  const wrapper = flex([controls, bar], {vertical: true, gap: 'medium', align: 'center'}, 'progress-stack')
  apply()
  return wrapper
}

export const semanticProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'Segmented 切 line/steps/circle/dashboard，Switch 切渐变；`classes` + `styles` 命中 root/body/rail/track/indicator，是语义样式而非 token 通路。',
  code,
  render,
}
