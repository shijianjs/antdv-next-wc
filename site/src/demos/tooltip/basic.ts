import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `return create('antdwc-tooltip', element => {
  element.append(
    slot('title', 'prompt text'),
    create('span', trigger => {
      trigger.className = 'tooltip-demo-basic'
      trigger.textContent = 'Tooltip will show on mouse enter.'
    }),
  )
})`

export const basicTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'basic',
  title: '基本用法',
  description: '把标题放进 title 插槽，默认插槽里放一个 span 作为触发元素。',
  code,
  render: () => create('antdwc-tooltip', (element) => {
    element.append(
      slot('title', 'prompt text'),
      create('span', (trigger) => {
        trigger.className = 'tooltip-demo-basic'
        trigger.textContent = 'Tooltip will show on mouse enter.'
      }),
    )
  }),
}
