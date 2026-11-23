import { create } from '../../dom'
import { switchStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const toggle = create('antdwc-switch', element => {
  element.checked = true
  element.disabled = true
})

const button = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Toggle disabled')
  element.addEventListener('click', () => {
    toggle.disabled = !toggle.disabled
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(toggle, button)
})`

/** Disabled is a plain prop toggle; the switch stays checked across it. */
export const disabledSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'disabled',
  title: '禁用',
  description: '按钮切换 disabled，选中状态不受影响。',
  code,
  render: () => {
    const toggle = create('antdwc-switch', (element) => {
      element.checked = true
      element.disabled = true
    })
    const button = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Toggle disabled')
      element.addEventListener('click', () => {
        toggle.disabled = !toggle.disabled
      })
    })
    const stack = switchStack()
    stack.append(toggle, button)
    return stack
  },
}
