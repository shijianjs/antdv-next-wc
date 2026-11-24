import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const value = create('antdwc-slider', element => {
  element.value = 30
})

const range = create('antdwc-slider', element => {
  element.value = [20, 50]
  element.range = true
})

let disabled = false
const toggle = create('antdwc-switch', element => {
  element.size = 'small'
  element.addEventListener('antdwc-update-checked', event => {
    disabled = Boolean(event.detail)
    value.disabled = disabled
    range.disabled = disabled
  })
})

const row = create('div', element => {
  element.className = 'slider-demo-basic'
  element.append(value, range, create('span', label => {
    label.append('Disabled: ')
  }), toggle)
})

return row`

/** `value` is controlled; the switch writes `disabled` onto both sliders. */
export const basicSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'basic',
  title: '基本',
  description: '单值与范围滑块，Switch 同步切换 disabled 状态。',
  code,
  render: () => {
    const value = create('antdwc-slider', (element) => {
      element.value = 30
    })
    const range = create('antdwc-slider', (element) => {
      element.value = [20, 50]
      element.range = true
    })
    let disabled = false
    const toggle = create('antdwc-switch', (element) => {
      element.size = 'small'
      element.addEventListener('antdwc-update-checked', (event) => {
        disabled = Boolean((event as CustomEvent).detail)
        value.disabled = disabled
        range.disabled = disabled
      })
    })
    return create('div', (element) => {
      element.className = 'slider-demo-basic'
      element.append(value, range, create('span', (label) => {
        label.append('Disabled: ')
      }), toggle)
    })
  },
}
