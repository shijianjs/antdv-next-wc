import { create, slot } from '../../dom'
import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './alert-demo.css'

const code = `const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
})

stack.append(
  create('antdwc-alert', element => {
    element.type = 'success'
    element.showIcon = true
    element.closable = true
    element.append(slot('title', 'Success Tips'), slot('action', create('antdwc-button', button => {
      button.type = 'text'
      button.size = 'small'
      button.append('UNDO')
    })))
  }),
  create('antdwc-alert', element => {
    element.type = 'error'
    element.showIcon = true
    element.description = 'Error Description Error Description Error Description Error Description'
    element.append(slot('title', 'Error Text'), slot('action', create('antdwc-button', button => {
      button.size = 'small'
      button.danger = true
      button.append('Detail')
    })))
  }),
  create('antdwc-alert', element => {
    element.type = 'warning'
    element.closable = true
    element.append(slot('title', 'Warning Text'), slot('action', create('antdwc-button', button => {
      button.size = 'small'
      button.type = 'text'
      button.append('Done')
    })))
  }),
  create('antdwc-alert', element => {
    element.type = 'info'
    element.closable = true
    element.description = 'Info Description Info Description Info Description Info Description'
    element.append(slot('title', 'Info Text'), slot('action', create('antdwc-flex', flex => {
      flex.vertical = true
      flex.gap = 'small'
      flex.className = 'alert-demo-actions'
      flex.append(
        create('antdwc-button', button => {
          button.size = 'small'
          button.type = 'primary'
          button.block = true
          button.append('Accept')
        }),
        create('antdwc-button', button => {
          button.size = 'small'
          button.danger = true
          button.ghost = true
          button.block = true
          button.append('Decline')
        }),
      )
    })))
  }),
)

return stack`

/** Actions sit in a named slot; buttons stay `antdwc-*` elements. */
export const actionAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'action',
  title: '操作',
  description: 'action 插槽可以放按钮或 Flex，第四个用两枚 block 按钮纵排。',
  code,
  render: () => {
    const stack = alertStack()
    stack.append(
      alertWithTitle('Success Tips', (element) => {
        element.type = 'success'
        element.showIcon = true
        element.closable = true
        element.append(slot('action', create('antdwc-button', (button) => {
          button.type = 'text'
          button.size = 'small'
          button.append('UNDO')
        })))
      }),
      alertWithTitle('Error Text', (element) => {
        element.type = 'error'
        element.showIcon = true
        element.description = 'Error Description Error Description Error Description Error Description'
        element.append(slot('action', create('antdwc-button', (button) => {
          button.size = 'small'
          button.danger = true
          button.append('Detail')
        })))
      }),
      alertWithTitle('Warning Text', (element) => {
        element.type = 'warning'
        element.closable = true
        element.append(slot('action', create('antdwc-button', (button) => {
          button.size = 'small'
          button.type = 'text'
          button.append('Done')
        })))
      }),
      alertWithTitle('Info Text', (element) => {
        element.type = 'info'
        element.closable = true
        element.description = 'Info Description Info Description Info Description Info Description'
        element.append(slot('action', create('antdwc-flex', (flex) => {
          flex.vertical = true
          flex.gap = 'small'
          flex.className = 'alert-demo-actions'
          flex.append(
            create('antdwc-button', (button) => {
              button.size = 'small'
              button.type = 'primary'
              button.block = true
              button.append('Accept')
            }),
            create('antdwc-button', (button) => {
              button.size = 'small'
              button.danger = true
              button.ghost = true
              button.block = true
              button.append('Decline')
            }),
          )
        })))
      }),
    )
    return stack
  },
}
