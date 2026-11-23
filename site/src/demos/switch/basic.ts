import { create } from '../../dom'
import { switchStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const status = create('span', element => {
  element.className = 'switch-demo-status'
  element.append('checked: true')
})

const toggle = create('antdwc-switch', element => {
  element.checked = true
  element.addEventListener('antdwc-update-checked', event => {
    status.textContent = 'checked: ' + String(event.detail)
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'small'
  element.append(toggle, status)
})`

/** `checked` is controlled: the demo mirrors the update event into a status label. */
export const basicSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'basic',
  title: '基本',
  description: 'checked 受控，update 事件同步到状态文字。',
  code,
  render: () => {
    const status = create('span', (element) => {
      element.className = 'switch-demo-status'
      element.append('checked: true')
    })
    const toggle = create('antdwc-switch', (element) => {
      element.checked = true
      element.addEventListener('antdwc-update-checked', (event) => {
        status.textContent = `checked: ${String((event as CustomEvent).detail)}`
      })
    })
    const stack = switchStack('small')
    stack.append(toggle, status)
    return stack
  },
}
