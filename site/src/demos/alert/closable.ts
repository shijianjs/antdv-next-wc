import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const types = [
  ['warning', 'Warning Title'],
  ['success', 'Success Title'],
  ['info', 'Info Title'],
  ['error', 'Error Title'],
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  for (const [type, title] of types) {
    element.append(
      create('antdwc-alert', alert => {
        alert.type = type
        alert.closable = { 'aria-label': 'close' }
        alert.append(slot('title', title))
      }),
    )
  }
})`

/** `closable` accepts an object so the close button can carry aria-label. */
export const closableAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'closable',
  title: '可关闭',
  description: 'closable 对象形态可补 aria-label；关闭动作由组件内部完成。',
  code,
  render: () => {
    const stack = alertStack()
    const types: Array<['warning' | 'success' | 'info' | 'error', string]> = [
      ['warning', 'Warning Title'],
      ['success', 'Success Title'],
      ['info', 'Info Title'],
      ['error', 'Error Title'],
    ]
    for (const [type, title] of types) {
      stack.append(
        alertWithTitle(title, (element) => {
          element.type = type
          element.closable = { 'aria-label': 'close' }
        }),
      )
    }
    return stack
  },
}
