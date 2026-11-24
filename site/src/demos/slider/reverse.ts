import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const single = create('antdwc-slider', element => {
  element.value = 30
  element.reverse = true
})
const range = create('antdwc-slider', element => {
  element.value = [20, 50]
  element.range = true
  element.reverse = true
})

const toggle = create('antdwc-switch', element => {
  element.size = 'small'
  element.checked = true
  element.addEventListener('antdwc-update-checked', event => {
    single.reverse = Boolean(event.detail)
    range.reverse = Boolean(event.detail)
  })
})

return create('div', element => {
  element.className = 'slider-demo-basic'
  element.append(single, range, create('span', label => {
    label.append('Reversed: ')
  }), toggle)
})`

/** `reverse` is mirrored onto both sliders by the switch. */
export const reverseSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'reverse',
  title: '反向',
  description: 'reverse 把滑动方向翻转，Switch 同时控制单值与范围滑块。',
  code,
  render: () => {
    const single = create('antdwc-slider', (element) => {
      element.value = 30
      element.reverse = true
    })
    const range = create('antdwc-slider', (element) => {
      element.value = [20, 50]
      element.range = true
      element.reverse = true
    })
    const toggle = create('antdwc-switch', (element) => {
      element.size = 'small'
      element.checked = true
      element.addEventListener('antdwc-update-checked', (event) => {
        const checked = Boolean((event as CustomEvent).detail)
        single.reverse = checked
        range.reverse = checked
      })
    })
    return create('div', (element) => {
      element.className = 'slider-demo-basic'
      element.append(single, range, create('span', (label) => {
        label.append('Reversed: ')
      }), toggle)
    })
  },
}
