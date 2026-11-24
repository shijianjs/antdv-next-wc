import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const block = create('div', element => { element.className = 'tooltip-align-block' })
const trigger = create('antdwc-button', element => { element.append('Trigger') })
const tooltip = create('antdwc-tooltip', element => {
  element.open = true
  element.placement = 'top'
  element.append(slot('title', 'Tooltip stays aligned'), trigger)
})
const stage = create('div', element => { element.className = 'tooltip-align-stage' })
stage.append(block, tooltip)
setTimeout(() => {
  block.className = 'tooltip-align-block tooltip-align-block-visible'
  block.textContent = 'Async content loaded.'
  tooltip.open = false
  requestAnimationFrame(() => { tooltip.open = true })
}, 1500)
return stage`

/** WC does not expose Tooltip's `forceAlign`; closing and reopening re-runs placement. */
export const forceAlignTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'force-align',
  title: '强制对齐',
  description: '1.5 秒后上方插入内容；WC 没有暴露 forceAlign，用关闭后重开触发重新定位。',
  code,
  render: () => {
    const block = create('div', (element) => { element.className = 'tooltip-align-block' })
    const trigger = create('antdwc-button', (element) => { element.append('Trigger') })
    const tooltip = create('antdwc-tooltip', (element) => {
      element.open = true
      element.placement = 'top'
      element.append(slot('title', 'Tooltip stays aligned'), trigger)
    })
    const stage = create('div', (element) => { element.className = 'tooltip-align-stage' })
    stage.append(block, tooltip)
    setTimeout(() => {
      block.className = 'tooltip-align-block tooltip-align-block-visible'
      block.textContent = 'Async content loaded.'
      tooltip.open = false
      requestAnimationFrame(() => { tooltip.open = true })
    }, 1500)
    return stage
  },
}
