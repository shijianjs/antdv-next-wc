import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './slider-demo.css'

const code = `const slider = create('antdwc-slider', element => {
  element.value = [20, 80]
  element.range = {editable: true, minCount: 1, maxCount: 5}
})

return create('div', element => {
  element.className = 'slider-demo-stack'
  element.append(slider)
})`

/** Editable range: click adds a handle, drag out or press delete removes it. */
export const editableSliderDemo: DemoDefinition = {
  component: 'slider',
  slug: 'editable',
  title: '动态增减节点',
  description: 'range.editable 允许点击添加手柄、拖出或按键删除，范围 1~5 个。',
  code,
  render: () => create('div', (element) => {
    element.className = 'slider-demo-stack'
    element.append(create('antdwc-slider', (slider) => {
      slider.value = [20, 80]
      slider.range = { editable: true, minCount: 1, maxCount: 5 }
    }))
  }),
}
