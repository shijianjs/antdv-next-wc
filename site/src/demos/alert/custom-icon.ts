import { slot } from '../../dom'
import { alertStack, alertWithTitle, smileyIcon } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './alert-demo.css'

const code = `const smiley = () => create('span', element => {
  element.className = 'alert-demo-smiley'
})

const entries = [
  ['success', 'showIcon = false', undefined],
  ['success', 'Success Tips', undefined],
  ['info', 'Informational Notes', undefined],
  ['warning', 'Warning', undefined],
  ['error', 'Error', undefined],
  ['success', 'Success Tips', 'Detailed description and advice about successful copywriting.'],
  ['info', 'Informational Notes', 'Additional description and information about copywriting.'],
  ['warning', 'Warning', 'This is a warning notice about copywriting.'],
  ['error', 'Error', 'This is an error message about copywriting.'],
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  entries.forEach(([type, title, description], index) => {
    element.append(
      create('antdwc-alert', alert => {
        alert.type = type
        if (index > 0) alert.showIcon = true
        if (description) alert.description = description
        alert.append(slot('title', title), slot('icon', smiley()))
      }),
    )
  })
})`

/** The icon slot accepts a light-DOM node; no icon package needs to be wrapped. */
export const customIconAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'custom-icon',
  title: '自定义图标',
  description: 'icon 插槽替换内置图标，showIcon=false 时也会显示。',
  code,
  render: () => {
    const stack = alertStack()
    const entries: Array<[
      'success' | 'info' | 'warning' | 'error',
      string,
      string | undefined,
    ]> = [
      ['success', 'showIcon = false', undefined],
      ['success', 'Success Tips', undefined],
      ['info', 'Informational Notes', undefined],
      ['warning', 'Warning', undefined],
      ['error', 'Error', undefined],
      ['success', 'Success Tips', 'Detailed description and advice about successful copywriting.'],
      ['info', 'Informational Notes', 'Additional description and information about copywriting.'],
      ['warning', 'Warning', 'This is a warning notice about copywriting.'],
      ['error', 'Error', 'This is an error message about copywriting.'],
    ]
    entries.forEach(([type, title, description], index) => {
      stack.append(
        alertWithTitle(title, (element) => {
          element.type = type
          if (index > 0) element.showIcon = true
          if (description) element.description = description
          element.append(slot('icon', smileyIcon()))
        }),
      )
    })
    return stack
  },
}
