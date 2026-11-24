import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const formatter = create('antdwc-slider', element => {
  element.value = 30
  element.tooltip = {formatter: value => String(value) + '%'}
})

const hidden = create('antdwc-slider', element => {
  element.value = 30
  element.tooltip = {formatter: null}
})

return create('div', element => {
  element.className = 'slider-demo-stack'
  element.append(formatter, hidden)
})`

/** Tooltip formatter and `null` formatter (no tooltip). */
export const tipFormatterSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'tip-formatter',
  title: '提示格式化',
  description: '`tooltip.formatter` 追加百分号；传 null 时完全不显示提示。',
  code,
  render: () => {
    const formatter = create('antdwc-slider', (element) => {
      element.value = 30
      element.tooltip = { formatter: (value?: number) => `${value}%` }
    })
    const hidden = create('antdwc-slider', (element) => {
      element.value = 30
      element.tooltip = { formatter: null }
    })
    return create('div', (element) => {
      element.className = 'slider-demo-stack'
      element.append(formatter, hidden)
    })
  },
}
