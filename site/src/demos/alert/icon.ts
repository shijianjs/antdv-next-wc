import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const entries = [
  ['success', 'Success Tips', undefined, false],
  ['info', 'Informational Notes', undefined, false],
  ['warning', 'Warning', undefined, true],
  ['error', 'Error', undefined, false],
  ['success', 'Success Tips', 'Detailed description and advice about successful copywriting.', false],
  ['info', 'Informational Notes', 'Additional description and information about copywriting.', false],
  ['warning', 'Warning', 'This is a warning notice about copywriting.', true],
  ['error', 'Error', 'This is an error message about copywriting.', false],
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  for (const [type, title, description, closable] of entries) {
    element.append(
      create('antdwc-alert', alert => {
        alert.type = type
        alert.showIcon = true
        if (description) alert.description = description
        if (closable) alert.closable = true
        alert.append(slot('title', title))
      }),
    )
  }
})`

/** Built-in type icons render without an icon package. */
export const iconAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'icon',
  title: '图标',
  description: 'showIcon 交给组件内置图标，标题/描述长短两种布局都在同一 demo 中。',
  code,
  render: () => {
    const stack = alertStack()
    const entries: Array<[
      'success' | 'info' | 'warning' | 'error',
      string,
      string | undefined,
      boolean,
    ]> = [
      ['success', 'Success Tips', undefined, false],
      ['info', 'Informational Notes', undefined, false],
      ['warning', 'Warning', undefined, true],
      ['error', 'Error', undefined, false],
      ['success', 'Success Tips', 'Detailed description and advice about successful copywriting.', false],
      ['info', 'Informational Notes', 'Additional description and information about copywriting.', false],
      ['warning', 'Warning', 'This is a warning notice about copywriting.', true],
      ['error', 'Error', 'This is an error message about copywriting.', false],
    ]
    for (const [type, title, description, closable] of entries) {
      stack.append(
        alertWithTitle(title, (element) => {
          element.type = type
          element.showIcon = true
          if (description) element.description = description
          if (closable) element.closable = true
        }),
      )
    }
    return stack
  },
}
