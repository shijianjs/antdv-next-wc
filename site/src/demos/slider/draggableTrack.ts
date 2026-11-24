import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const slider = create('antdwc-slider', element => {
  element.value = [20, 50]
  element.range = {draggableTrack: true}
})

return create('div', element => {
  element.className = 'slider-demo-stack'
  element.append(slider)
})`

/** Whole range track can be dragged as one block. */
export const draggableTrackSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'draggableTrack',
  title: '范围可拖动',
  description: 'range.draggableTrack 让两个手柄之间的整段轨道一起拖动。',
  code,
  render: () => create('div', (element) => {
    element.className = 'slider-demo-stack'
    element.append(create('antdwc-slider', (slider) => {
      slider.value = [20, 50]
      slider.range = { draggableTrack: true }
    }))
  }),
}
