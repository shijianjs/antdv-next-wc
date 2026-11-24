import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const stack = create('div', element => { element.className = 'tooltip-demo-grid' })
const make = (label, placement) => create('antdwc-tooltip', element => {
  element.unique = true
  element.placement = placement
  element.append(
    slot('title', 'prompt text'),
    create('antdwc-button', button => { button.append(label) }),
  )
})
stack.append(make('Top A', 'top'), make('Top B', 'top'), make('Bottom A', 'bottom'), make('Bottom B', 'bottom'))
return stack`

/** ConfigProvider's global `tooltip.unique` has no WC equivalent; set it on each Tooltip. */
export const smoothTransitionTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'smooth-transition',
  title: '平滑过渡',
  description: '上游用 ConfigProvider 的全局 unique；WC 下没有 ConfigProvider，改成每个 Tooltip 设 unique=true。',
  code,
  render: () => {
    const stack = create('div', (element) => { element.className = 'tooltip-demo-grid' })
    const make = (label: string, placement: 'top' | 'bottom') => create('antdwc-tooltip', (element) => {
      element.unique = true
      element.placement = placement
      element.append(
        slot('title', 'prompt text'),
        create('antdwc-button', (button) => { button.append(label) }),
      )
    })
    stack.append(make('Top A', 'top'), make('Top B', 'top'), make('Bottom A', 'bottom'), make('Bottom B', 'bottom'))
    return stack
  },
}
