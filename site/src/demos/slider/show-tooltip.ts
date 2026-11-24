import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const slider = create('antdwc-slider', element => {
  element.value = 30
  element.tooltip = {open: true}
})

return create('div', element => {
  element.className = 'slider-demo-stack'
  element.append(slider)
})`

/** `tooltip.open = true` keeps the value bubble visible. */
export const showTooltipSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'show-tooltip',
  title: '始终显示提示',
  description: 'tooltip.open 为 true 时，即使不拖动也一直显示数值气泡。',
  code,
  render: () => create('div', (element) => {
    element.className = 'slider-demo-stack'
    element.append(create('antdwc-slider', (slider) => {
      slider.value = 30
      slider.tooltip = { open: true }
    }))
  }),
}
