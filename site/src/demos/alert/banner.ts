import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-alert', alert => {
      alert.banner = true
      alert.append(slot('title', 'Warning text'))
    }),
    create('antdwc-alert', alert => {
      alert.banner = true
      alert.closable = true
      alert.append(slot('title', 'Very long warning text warning text text text text text text text'))
    }),
    create('antdwc-alert', alert => {
      alert.banner = true
      alert.showIcon = false
      alert.append(slot('title', 'Warning text without icon'))
    }),
    create('antdwc-alert', alert => {
      alert.banner = true
      alert.type = 'error'
      alert.append(slot('title', 'Error text'))
    }),
  )
})`

/** Banner defaults to warning + icon; `showIcon=false` is an explicit exception. */
export const bannerAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'banner',
  title: '顶部公告',
  description: 'banner 只改布局语义，图标仍可单独关闭。',
  code,
  render: () => {
    const stack = alertStack()
    stack.append(
      alertWithTitle('Warning text', (element) => {
        element.banner = true
      }),
      alertWithTitle('Very long warning text warning text text text text text text text', (element) => {
        element.banner = true
        element.closable = true
      }),
      alertWithTitle('Warning text without icon', (element) => {
        element.banner = true
        element.showIcon = false
      }),
      alertWithTitle('Error text', (element) => {
        element.banner = true
        element.type = 'error'
      }),
    )
    return stack
  },
}
