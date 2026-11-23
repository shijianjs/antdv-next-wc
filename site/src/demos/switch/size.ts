import { create } from '../../dom'
import { switchStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-switch', toggle => { toggle.checked = true }),
    create('antdwc-switch', toggle => {
      toggle.checked = true
      toggle.size = 'small'
    }),
  )
})`

/** `size="small"` only changes the control's scale. */
export const sizeSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'size',
  title: '两种大小',
  description: '默认尺寸与 small 并排对比。',
  code,
  render: () => {
    const stack = switchStack()
    stack.append(
      create('antdwc-switch', (toggle) => {
        toggle.checked = true
      }),
      create('antdwc-switch', (toggle) => {
        toggle.checked = true
        toggle.size = 'small'
      }),
    )
    return stack
  },
}
