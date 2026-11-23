import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const types = [
  ['success', 'Success Text', 'Success Description Success Description Success Description'],
  ['info', 'Info Text', 'Info Description Info Description Info Description Info Description'],
  ['warning', 'Warning Text', 'Warning Description Warning Description Warning Description'],
  ['error', 'Error Text', 'Error Description Error Description Error Description'],
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  for (const [type, title, description] of types) {
    element.append(
      create('antdwc-alert', alert => {
        alert.type = type
        alert.description = description
        alert.append(slot('title', title))
      }),
    )
  }
})`

/** Description is a string prop; only the title needs slot plumbing. */
export const descriptionAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'description',
  title: '含辅助性文字',
  description: 'description 是普通属性，标题仍通过 title 插槽传入。',
  code,
  render: () => {
    const stack = alertStack()
    const types: Array<['success' | 'info' | 'warning' | 'error', string, string]> = [
      ['success', 'Success Text', 'Success Description Success Description Success Description'],
      ['info', 'Info Text', 'Info Description Info Description Info Description Info Description'],
      ['warning', 'Warning Text', 'Warning Description Warning Description Warning Description'],
      ['error', 'Error Text', 'Error Description Error Description Error Description'],
    ]
    for (const [type, title, description] of types) {
      stack.append(
        alertWithTitle(title, (element) => {
          element.type = type
          element.description = description
        }),
      )
    }
    return stack
  },
}
