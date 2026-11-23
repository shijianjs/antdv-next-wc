import { create } from '../../dom'
import { switchStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-switch', toggle => {
      toggle.checked = true
      toggle.loading = true
    }),
    create('antdwc-switch', toggle => {
      toggle.checked = false
      toggle.size = 'small'
      toggle.loading = true
    }),
  )
})`

/** `loading` blocks changes and shows a spinner in the handle. */
export const loadingSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'loading',
  title: '加载中',
  description: '默认与大/小尺寸各一条 loading 开关。',
  code,
  render: () => {
    const stack = switchStack()
    stack.append(
      create('antdwc-switch', (toggle) => {
        toggle.checked = true
        toggle.loading = true
      }),
      create('antdwc-switch', (toggle) => {
        toggle.checked = false
        toggle.size = 'small'
        toggle.loading = true
      }),
    )
    return stack
  },
}
