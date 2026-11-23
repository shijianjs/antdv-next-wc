import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-checkbox', element => {
  element.checked = false
  element.append('Checkbox')
  element.addEventListener('antdwc-update-checked', event => {
    element.checked = event.detail
  })
})`

/** Controlled `checked` plus the update event keeps the box in sync without a wrapper. */
export const basicCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'basic',
  title: '基本',
  description: 'checked 受控，update 事件回写自身状态。',
  code,
  render: () => create('antdwc-checkbox', (element) => {
    element.checked = false
    element.append('Checkbox')
    element.addEventListener('antdwc-update-checked', (event) => {
      element.checked = (event as CustomEvent).detail
    })
  }),
}
