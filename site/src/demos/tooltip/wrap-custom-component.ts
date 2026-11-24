import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const trigger = create('span', element => {
  element.className = 'tooltip-custom-trigger'
  element.textContent = 'This text is inside a component with the necessary events exposed.'
})
return create('antdwc-tooltip', element => {
  element.append(slot('title', 'prompt text'), trigger)
})`

export const wrapCustomComponentTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'wrap-custom-component',
  title: '包裹自定义组件',
  description: '默认插槽里的自定义节点自带事件即可；WC 下用 span 表示一个透传事件的组件。',
  code,
  render: () => {
    const trigger = create('span', (element) => {
      element.className = 'tooltip-custom-trigger'
      element.textContent = 'This text is inside a component with the necessary events exposed.'
    })
    return create('antdwc-tooltip', (element) => {
      element.append(slot('title', 'prompt text'), trigger)
    })
  },
}
