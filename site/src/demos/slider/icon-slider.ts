import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const frown = create('span', element => {
  element.className = 'slider-demo-face is-active'
  element.append('☹')
})
const smile = create('span', element => {
  element.className = 'slider-demo-face'
  element.append('☺')
})

const slider = create('antdwc-slider', element => {
  element.value = 0
  element.min = 0
  element.max = 20
  element.addEventListener('antdwc-update-value', event => {
    const value = Number(event.detail)
    frown.classList.toggle('is-active', value < 10)
    smile.classList.toggle('is-active', value >= 10)
  })
})

return create('div', element => {
  element.className = 'slider-demo-icons'
  element.append(frown, slider, smile)
})`

/** Icons change emphasis at the midpoint as the handle moves. */
export const iconSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'icon-slider',
  title: '带图标',
  description: '滑块两侧图标随中点变化切换高亮，业务含义由页面 CSS 表达。',
  code,
  render: () => {
    const frown = create('span', (element) => {
      element.className = 'slider-demo-face is-active'
      element.append('☹')
    })
    const smile = create('span', (element) => {
      element.className = 'slider-demo-face'
      element.append('☺')
    })
    const slider = create('antdwc-slider', (element) => {
      element.value = 0
      element.min = 0
      element.max = 20
      element.addEventListener('antdwc-update-value', (event) => {
        const value = Number((event as CustomEvent).detail)
        frown.classList.toggle('is-active', value < 10)
        smile.classList.toggle('is-active', value >= 10)
      })
    })
    return create('div', (element) => {
      element.className = 'slider-demo-icons'
      element.append(frown, slider, smile)
    })
  },
}
