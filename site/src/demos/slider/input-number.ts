import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const makeRow = (min, max, step, start) => {
  const slider = create('antdwc-slider', element => {
    element.value = start
    element.min = min
    element.max = max
    element.step = step
    element.className = 'slider-demo-sync-slider'
  })
  const number = create('antdwc-input-number', element => {
    element.value = start
    element.min = min
    element.max = max
    element.step = step
    element.className = 'slider-demo-sync-number'
  })
  slider.addEventListener('antdwc-update-value', event => {
    number.value = Number(event.detail)
  })
  number.addEventListener('antdwc-update-value', event => {
    slider.value = Number(event.detail)
  })
  return create('div', element => {
    element.className = 'slider-demo-sync-row'
    element.append(slider, number)
  })
}

return create('div', element => {
  element.className = 'slider-demo-sync'
  element.append(makeRow(1, 20, 1, 1), makeRow(0, 1, 0.01, 0))
})`

/** Slider and InputNumber share one value through update events. */
export const inputNumberSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'input-number',
  title: '带数字输入框',
  description: '双向同步：滑块更新写入 InputNumber，InputNumber 更新写回滑块。',
  code,
  render: () => {
    const makeRow = (min: number, max: number, step: number, start: number) => {
      const slider = create('antdwc-slider', (element) => {
        element.value = start
        element.min = min
        element.max = max
        element.step = step
        element.className = 'slider-demo-sync-slider'
      })
      const number = create('antdwc-input-number', (element) => {
        element.value = start
        element.min = min
        element.max = max
        element.step = step
        element.className = 'slider-demo-sync-number'
      })
      slider.addEventListener('antdwc-update-value', (event) => {
        number.value = Number((event as CustomEvent).detail)
      })
      number.addEventListener('antdwc-update-value', (event) => {
        slider.value = Number((event as CustomEvent).detail)
      })
      return create('div', (element) => {
        element.className = 'slider-demo-sync-row'
        element.append(slider, number)
      })
    }
    return create('div', (element) => {
      element.className = 'slider-demo-sync'
      element.append(makeRow(1, 20, 1, 1), makeRow(0, 1, 0.01, 0))
    })
  },
}
