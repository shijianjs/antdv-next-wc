import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, row, stack} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification

function open(placement) {
  notification.destroy()
  notification.info({
    title: 'Notification ' + placement,
    description: 'Hello, Antdv Next!',
    placement,
  })
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(
    create('antdwc-flex', row => {
      row.gap = 'middle'
      row.append(
        create('antdwc-button', button => {
          button.type = 'primary'
          button.textContent = 'topLeft'
          button.addEventListener('click', () => open('topLeft'))
        }),
        create('antdwc-button', button => {
          button.type = 'primary'
          button.textContent = 'topRight'
          button.addEventListener('click', () => open('topRight'))
        }),
      )
    }),
    create('antdwc-flex', row => {
      row.gap = 'middle'
      row.append(
        create('antdwc-button', button => {
          button.type = 'primary'
          button.textContent = 'bottomLeft'
          button.addEventListener('click', () => open('bottomLeft'))
        }),
        create('antdwc-button', button => {
          button.type = 'primary'
          button.textContent = 'bottomRight'
          button.addEventListener('click', () => open('bottomRight'))
        }),
      )
    }),
  )
})`

/**
 * WC static service replaces the Vue `useNotification` hook. The context
 * holder is gone because notices render into `document.body`.
 */
export const hooksNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'hooks',
  title: 'Hooks 调用',
  description:
    'WC 服务没有 contextHolder，直接用 `antdwcNotification.info`；四个按钮分别从左上、右上、左下、右下打开通知。',
  code,
  render: () => {
    const open = (placement: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight') => {
      window.antdwcNotification.destroy()
      window.antdwcNotification.info({
        title: `Notification ${placement}`,
        description: 'Hello, Antdv Next!',
        placement,
      })
    }
    return stack(
      row(
        button('topLeft', () => open('topLeft'), 'primary'),
        button('topRight', () => open('topRight'), 'primary'),
      ),
      row(
        button('bottomLeft', () => open('bottomLeft'), 'primary'),
        button('bottomRight', () => open('bottomRight'), 'primary'),
      ),
    )
  },
}
