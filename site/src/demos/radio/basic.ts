import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-radio', element => {
  element.checked = false
  element.append('Radio')
  element.addEventListener('antdwc-update-checked', event => {
    element.checked = event.detail
  })
})`

/** A standalone radio keeps its own checked state through the update event. */
export const basicRadioDemo: DemoDefinition = {
  component: 'radio',
  slug: 'basic',
  title: '基本',
  description: 'checked 受控，update 事件回写选中状态。',
  code,
  render: () => create('antdwc-radio', (element) => {
    element.checked = false
    element.append('Radio')
    element.addEventListener('antdwc-update-checked', (event) => {
      element.checked = (event as CustomEvent).detail
    })
  }),
}
