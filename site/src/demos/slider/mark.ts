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

const heading = text => create('h4', element => {
  element.className = 'slider-demo-heading'
  element.append(text)
})

const make = (value, configure) => create('antdwc-slider', element => {
  element.value = value
  element.marks = marks
  configure?.(element)
})

return create('div', element => {
  element.className = 'slider-demo-marks'
  element.append(
    heading('included=true'),
    make(37),
    make([26, 37], slider => { slider.range = true }),
    heading('included=false'),
    make(37, slider => { slider.included = false }),
    heading('marks & step'),
    make(37, slider => { slider.step = 10 }),
    heading('step=null'),
    make(37, slider => { slider.step = null }),
  )
})`

/** Marks with per-mark style and step combinations. */
export const markSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'mark',
  title: '带标签的滑块',
  description: 'marks 支持字符串和 {style,label}；step=null 时只能停在标记点。',
  code,
  render: () => {
    const heading = (text: string) => create('h4', (element) => {
      element.className = 'slider-demo-heading'
      element.append(text)
    })
    const make = (value: number | number[], configure?: (element: HTMLElementTagNameMap['antdwc-slider']) => void) =>
      create('antdwc-slider', (element) => {
        element.value = value
        element.marks = marks
        configure?.(element)
      })
    return create('div', (element) => {
      element.className = 'slider-demo-marks'
      element.append(
        heading('included=true'),
        make(37),
        make([26, 37], (slider) => { slider.range = true }),
        heading('included=false'),
        make(37, (slider) => { slider.included = false }),
        heading('marks & step'),
        make(37, (slider) => { slider.step = 10 }),
        heading('step=null'),
        make(37, (slider) => { slider.step = null }),
      )
    })
  },
}
