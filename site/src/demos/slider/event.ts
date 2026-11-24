import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const status = create('span', element => {
  element.className = 'slider-demo-status'
  element.append('change: -, complete: -')
})

const single = create('antdwc-slider', element => {
  element.value = 30
  element.addEventListener('antdwc-change', event => {
    status.textContent = 'change: ' + String(event.detail)
  })
  element.addEventListener('antdwc-changeComplete', event => {
    status.textContent = 'complete: ' + String(event.detail)
  })
})

const range = create('antdwc-slider', element => {
  element.value = [20, 50]
  element.range = true
  element.step = 10
  element.addEventListener('antdwc-change', event => {
    status.textContent = 'range change: ' + String(event.detail)
  })
  element.addEventListener('antdwc-changeComplete', event => {
    status.textContent = 'range complete: ' + String(event.detail)
  })
})

return create('div', element => {
  element.className = 'slider-demo-stack'
  element.append(single, range, status)
})`

/** `change` fires while dragging; `changeComplete` on release/keyup. */
export const eventSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'event',
  title: '事件',
  description: '拖动中收到 antdwc-change，释放时收到 antdwc-changeComplete。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'slider-demo-status'
      element.append('change: -, complete: -')
    })
    const single = create('antdwc-slider', (element) => {
      element.value = 30
      element.addEventListener('antdwc-change', (event) => {
        status.textContent = `change: ${String((event as CustomEvent).detail)}`
      })
      element.addEventListener('antdwc-changeComplete', (event) => {
        status.textContent = `complete: ${String((event as CustomEvent).detail)}`
      })
    })
    const range = create('antdwc-slider', (element) => {
      element.value = [20, 50]
      element.range = true
      element.step = 10
      element.addEventListener('antdwc-change', (event) => {
        status.textContent = `range change: ${String((event as CustomEvent).detail)}`
      })
      element.addEventListener('antdwc-changeComplete', (event) => {
        status.textContent = `range complete: ${String((event as CustomEvent).detail)}`
      })
    })
    return create('div', (element) => {
      element.className = 'slider-demo-stack'
      element.append(single, range, status)
    })
  },
}
