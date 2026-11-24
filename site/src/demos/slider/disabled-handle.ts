import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `let disabled = [false, false, false]
const slider = create('antdwc-slider', element => {
  element.value = [20, 50, 80]
  element.range = {draggableTrack: true, minCount: 2, maxCount: 5}
  element.disabled = disabled
})

const labels = ['Disabled Handle 1', 'Disabled Handle 2', 'Disabled Handle 3']
return create('div', element => {
  element.className = 'slider-demo-handles'
  element.append(slider)
  const row = create('div', element => {
    element.className = 'slider-demo-handle-row'
  })
  labels.forEach((label, index) => {
    const box = create('antdwc-checkbox', element => {
      element.checked = disabled[index]
      element.append(label)
      element.addEventListener('antdwc-update-checked', event => {
        disabled = disabled.map((value, i) => i === index ? Boolean(event.detail) : value)
        slider.disabled = disabled
      })
    })
    row.append(box)
  })
  element.append(row)
})`

/** Each checkbox writes one slot of the `disabled` boolean array. */
export const disabledHandleSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'disabled-handle',
  title: '禁用部分手柄',
  description: 'range 模式下 disabled 传布尔数组，checkbox 按索引改写并整体回写。',
  code,
  render: () => {
    let disabled = [false, false, false]
    const slider = create('antdwc-slider', (element) => {
      element.value = [20, 50, 80]
      element.range = { draggableTrack: true, minCount: 2, maxCount: 5 }
      element.disabled = disabled
    })
    const labels = ['Disabled Handle 1', 'Disabled Handle 2', 'Disabled Handle 3']
    return create('div', (element) => {
      element.className = 'slider-demo-handles'
      element.append(slider)
      const row = create('div', (rowElement) => {
        rowElement.className = 'slider-demo-handle-row'
      })
      labels.forEach((label, index) => {
        const box = create('antdwc-checkbox', (checkbox) => {
          checkbox.checked = disabled[index]
          checkbox.append(label)
          checkbox.addEventListener('antdwc-update-checked', (event) => {
            disabled = disabled.map((value, i) => (i === index ? Boolean((event as CustomEvent).detail) : value))
            slider.disabled = disabled
          })
        })
        row.append(box)
      })
      element.append(row)
    })
  },
}
