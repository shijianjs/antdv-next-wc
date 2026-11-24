import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `return create('antdwc-mentions', element => {
  element.placement = 'top'
  element.style.width = '100%'
  element.placeholder = 'You can use @ to ref user here'
  element.options = [
    { value: 'afc163', label: 'afc163' },
    { value: 'zombieJ', label: 'zombieJ' },
  ]
})`

/** Mentions popup above the input. */
export const placementMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'placement',
  title: '弹出层位置',
  description: 'placement=top，候选列表从输入框上方向上展开；输入 @ 可见。',
  code,
  render: () =>
    create('antdwc-mentions', (element) => {
      element.placement = 'top'
      element.style.width = '100%'
      element.placeholder = 'You can use @ to ref user here'
      element.options = [
        {value: 'afc163', label: 'afc163'},
        {value: 'zombieJ', label: 'zombieJ'},
      ]
    }),
}
