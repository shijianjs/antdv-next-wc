import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const types = [
  ['success', 'Success Text'],
  ['info', 'Info Text'],
  ['warning', 'Warning Text'],
  ['error', 'Error Text'],
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  for (const [type, title] of types) {
    element.append(
      create('antdwc-alert', alert => {
        alert.type = type
        alert.append(slot('title', title))
      }),
    )
  }
})`

/** Four semantic types, all driven by the same `type` prop. */
export const styleAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'style',
  title: '更多类型',
  description: 'success / info / warning / error 四种类型共享同一个 Alert 元素。',
  code,
  render: () => {
    const stack = alertStack()
    const types: Array<['success' | 'info' | 'warning' | 'error', string]> = [
      ['success', 'Success Text'],
      ['info', 'Info Text'],
      ['warning', 'Warning Text'],
      ['error', 'Error Text'],
    ]
    for (const [type, title] of types) {
      stack.append(
        alertWithTitle(title, (element) => {
          element.type = type
        }),
      )
    }
    return stack
  },
}
