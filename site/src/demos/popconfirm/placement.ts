import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const placements = [
  'topLeft', 'top', 'topRight',
  'leftTop', 'rightTop',
  'left', 'right',
  'leftBottom', 'rightBottom',
  'bottomLeft', 'bottom', 'bottomRight',
]

const nodes = placements.map(placement => create('antdwc-popconfirm', element => {
  element.placement = placement
  element.arrow = {pointAtCenter: true}
  element.okText = 'Yes'
  element.cancelText = 'No'
  element.className = 'placement-' + placement
  element.append(
    slot('title', 'Are you sure to delete this task?'),
    slot('description', 'Delete the task'),
    create('antdwc-button', button => button.append(placement)),
  )
}))

return create('div', element => {
  element.className = 'popconfirm-placement-grid'
  element.append(...nodes)
})`

const placements = [
  'topLeft', 'top', 'topRight',
  'leftTop', 'rightTop',
  'left', 'right',
  'leftBottom', 'rightBottom',
  'bottomLeft', 'bottom', 'bottomRight',
]

function render(): HTMLElement {
  const nodes = placements.map((placement) =>
    create('antdwc-popconfirm', (element) => {
      element.placement = placement as typeof element.placement
      element.arrow = {pointAtCenter: true}
      element.okText = 'Yes'
      element.cancelText = 'No'
      element.className = `placement-${placement}`
      element.append(
        slot('title', 'Are you sure to delete this task?'),
        slot('description', 'Delete the task'),
        triggerButton(placement),
      )
    }),
  )
  return create('div', (element) => {
    element.className = 'popconfirm-placement-grid'
    element.append(...nodes)
  })
}

export const placementPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'placement',
  title: '位置',
  description: '十二个 `placement` 按方位摆成网格；`arrow` 是对象 prop，写 `{pointAtCenter:true}`，不能当 HTML attribute。',
  code,
  render,
}
