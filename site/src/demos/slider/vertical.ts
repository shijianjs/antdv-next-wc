import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const marks = {
  0: '0°C',
  26: '26°C',
  37: '37°C',
  100: { style: { color: '#f50' }, label: '100°C' },
}

const code = `const marks = {
  0: '0°C',
  26: '26°C',
  37: '37°C',
  100: {style: {color: '#f50'}, label: '100°C'},
}

const frame = slider => create('div', element => {
  element.className = 'slider-demo-vertical'
  element.append(slider)
})

return create('div', element => {
  element.className = 'slider-demo-vertical-row'
  element.append(
    frame(create('antdwc-slider', slider => {
      slider.value = 30
      slider.vertical = true
    })),
    frame(create('antdwc-slider', slider => {
      slider.value = [20, 50]
      slider.vertical = true
      slider.range = true
      slider.step = 10
    })),
    frame(create('antdwc-slider', slider => {
      slider.value = [26, 37]
      slider.vertical = true
      slider.range = true
      slider.marks = marks
    })),
  )
})`

/** Vertical orientation with single, range, and marks variants. */
export const verticalSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'vertical',
  title: '垂直方向',
  description: 'vertical 下三种形态，容器固定 300px 高。',
  code,
  render: () => {
    const frame = (slider: HTMLElement) => create('div', (element) => {
      element.className = 'slider-demo-vertical'
      element.append(slider)
    })
    return create('div', (element) => {
      element.className = 'slider-demo-vertical-row'
      element.append(
        frame(create('antdwc-slider', (slider) => {
          slider.value = 30
          slider.vertical = true
        })),
        frame(create('antdwc-slider', (slider) => {
          slider.value = [20, 50]
          slider.vertical = true
          slider.range = true
          slider.step = 10
        })),
        frame(create('antdwc-slider', (slider) => {
          slider.value = [26, 37]
          slider.vertical = true
          slider.range = true
          slider.marks = marks
        })),
      )
    })
  },
}
