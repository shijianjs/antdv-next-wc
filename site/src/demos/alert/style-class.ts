import { create, slot } from '../../dom'
import { alertStack, alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const dashedRoot = {
  border: '2px dashed #d9d9d9',
  borderRadius: '8px',
  padding: '8px',
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'

  element.append(
    create('antdwc-alert', alert => {
      alert.type = 'info'
      alert.showIcon = true
      alert.classes = { root: 'demo-alert-root' }
      alert.styles = {
        root: dashedRoot,
        icon: { fontSize: '18px' },
        section: { fontWeight: 500 },
      }
      alert.append(
        slot('title', 'Object styles'),
        slot('action', create('antdwc-button', button => {
          button.size = 'small'
          button.append('Action')
        })),
      )
    }),
    create('antdwc-alert', alert => {
      alert.type = 'success'
      alert.showIcon = true
      alert.classes = { root: 'demo-alert-root' }
      alert.styles = info => info?.props?.type === 'success'
        ? {
            root: { backgroundColor: 'rgba(82, 196, 26, 0.1)', borderColor: '#b7eb8f' },
            icon: { color: '#52c41a' },
          }
        : {}
      alert.append(slot('title', 'Function styles'))
    }),
  )
})`

/** `classes` lands inside the shadow root, so page CSS cannot see it; `styles` is
 *  the reliable visual channel and the demo uses it for both object and function form. */
export const styleClassAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'style-class',
  title: '自定义样式',
  description: 'classes 跨 shadow 不生效，这里用 styles 的对象与函数两种形态。',
  code,
  render: () => {
    const stack = alertStack()
    stack.gap = 'small'
    stack.append(
      alertWithTitle('Object styles', (element) => {
        element.type = 'info'
        element.showIcon = true
        element.classes = { root: 'demo-alert-root' }
        element.styles = {
          root: {
            border: '2px dashed #d9d9d9',
            borderRadius: '8px',
            padding: '8px',
          },
          icon: { fontSize: '18px' },
          section: { fontWeight: 500 },
        }
        element.append(slot('action', create('antdwc-button', (button) => {
          button.size = 'small'
          button.append('Action')
        })))
      }),
      alertWithTitle('Function styles', (element) => {
        element.type = 'success'
        element.showIcon = true
        element.classes = { root: 'demo-alert-root' }
        element.styles = (info) =>
          info?.props?.type === 'success'
            ? {
                root: { backgroundColor: 'rgba(82, 196, 26, 0.1)', borderColor: '#b7eb8f' },
                icon: { color: '#52c41a' },
              }
            : {}
      }),
    )
    return stack
  },
}
