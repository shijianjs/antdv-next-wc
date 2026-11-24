import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stage} from './shared'
import './float-button-demo.css'

const code = `const placements = ['top', 'right', 'bottom', 'left']
const icons = ['↑', '→', '↓', '←']
const stage = create('div', element => { element.className = 'float-button-placement-stage' })
placements.forEach((placement, index) => {
  const box = create('div', element => { element.className = 'float-button-placement-box' })
  const group = create('antdwc-float-button-group', element => {
    element.placement = placement
    element.trigger = 'click'
    element.type = 'primary'
    element.shape = 'circle'
    element.styles = {root: {position: 'absolute', insetInlineEnd: '30px', insetBlockEnd: '0px'}}
    element.append(slot('icon', icons[index] ?? ''), create('antdwc-float-button'), create('antdwc-float-button', button => { button.icon = '💬' }))
  })
  box.append(group)
  stage.append(box)
})
return stage`

export const placementFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'placement',
  title: '弹出位置',
  description: 'top / right / bottom / left 四个方向各放在一个方框里，点击圆心按钮展开。',
  code,
  render: () => {
    const wrapper = stage([], 'float-button-placement-stage')
    const placements = ['top', 'right', 'bottom', 'left'] as const
    const icons = ['↑', '→', '↓', '←']
    placements.forEach((placement, index) => {
      const box = create('div', (element) => { element.className = 'float-button-placement-box' })
      const group = create('antdwc-float-button-group', (element) => {
        element.placement = placement
        element.trigger = 'click'
        element.type = 'primary'
        element.shape = 'circle'
        element.styles = {root: {position: 'absolute', insetInlineEnd: '30px', insetBlockEnd: '0px'}}
        element.append(
          slot('icon', icons[index] ?? ''),
          create('antdwc-float-button'),
          create('antdwc-float-button', (button) => { button.icon = '💬' }),
        )
      })
      box.append(group)
      wrapper.append(box)
    })
    return wrapper
  },
}
