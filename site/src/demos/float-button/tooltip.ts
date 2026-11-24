import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const make = (element, text) => {
  element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', ...(text ? {insetBlockEnd: '108px'} : {insetBlockEnd: '24px'})}}
  return element
}
const objectTooltip = create('antdwc-float-button', element => {
  element.tooltip = {title: 'Tooltip', color: 'blue', placement: 'top'}
})
const slotTooltip = create('antdwc-float-button', element => {
  element.append(slot('tooltip', 'Documents'))
})
const stage = create('div', element => {
  element.className = 'float-button-stage'
  element.append(make(objectTooltip, true), make(slotTooltip, false))
})
return stage`

export const tooltipFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'tooltip',
  title: '气泡卡片',
  description: 'tooltip 对象走 property，文案也能放进 tooltip 插槽；悬停按钮查看气泡。',
  code,
  render: () => {
    const objectTooltip = create('antdwc-float-button', (element) => {
      element.tooltip = {title: 'Tooltip', color: 'blue', placement: 'top'}
      element.styles = {root: at(24, 108)}
    })
    const slotTooltip = create('antdwc-float-button', (element) => {
      element.styles = {root: at(24, 24)}
      element.append(slot('tooltip', 'Documents'))
    })
    return stage([objectTooltip, slotTooltip])
  },
}
