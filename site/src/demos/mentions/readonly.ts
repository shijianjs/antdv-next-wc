import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-mentions', input => {
      input.value = '@afc163'
      input.readOnly = true
      input.style.width = '100%'
    }),
    create('antdwc-mentions', input => {
      input.value = '@afc163'
      input.disabled = true
      input.style.width = '100%'
    }),
  )
})`

/** Read-only and disabled Mentions. */
export const readonlyMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'readonly',
  title: '只读与禁用',
  description: 'readOnly 保留文本并允许选中，disabled 整体禁用。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-mentions', (input) => {
          input.value = '@afc163'
          input.readOnly = true
          input.style.width = '100%'
        }),
        create('antdwc-mentions', (input) => {
          input.value = '@afc163'
          input.disabled = true
          input.style.width = '100%'
        }),
      )
    }),
}
