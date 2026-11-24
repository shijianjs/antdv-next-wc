import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const number = create('antdwc-input-number', element => {
  element.value = 3
  element.min = 1
  element.max = 10
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

return number`

/** Controlled value clamped to [1, 10]. */
export const basicInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'basic',
  title: '基本',
  description: '数字输入框，min / max 限制在 1~10，update 事件回写 value。',
  code,
  render: () => create('antdwc-input-number', (element) => {
    element.value = 3
    element.min = 1
    element.max = 10
    element.addEventListener('antdwc-update-value', (event) => {
      element.value = (event as CustomEvent).detail
    })
  }),
}
