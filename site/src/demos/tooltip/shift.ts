import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const trigger = create('antdwc-button', element => { element.type = 'primary'; element.append('Scroll The Window') })
const tooltip = create('antdwc-tooltip', element => {
  element.placement = 'topRight'
  element.append(slot('title', 'Thanks for using antd. Have a nice day !'), trigger)
})
const content = create('div', element => { element.className = 'tooltip-shift-content'; element.append(tooltip) })
const stage = create('div', element => { element.className = 'tooltip-shift-stage'; element.append(content) })
requestAnimationFrame(() => { tooltip.open = true })
return stage`

export const shiftTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'shift',
  title: '贴边自动偏移',
  description: '触发按钮贴着舞台右缘，气泡用 topRight 向左展开并由自动偏移校正箭头。',
  code,
  render: () => {
    const trigger = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Scroll The Window')
    })
    const tooltip = create('antdwc-tooltip', (element) => {
      element.placement = 'topRight'
      element.append(slot('title', 'Thanks for using antd. Have a nice day !'), trigger)
    })
    const content = create('div', (element) => {
      element.className = 'tooltip-shift-content'
      element.append(tooltip)
    })
    const stage = create('div', (element) => {
      element.className = 'tooltip-shift-stage'
      element.append(content)
    })
    requestAnimationFrame(() => { tooltip.open = true })
    return stage
  },
}
