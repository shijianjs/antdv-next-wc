import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the notification box'
  element.addEventListener('click', () => {
    notification.destroy()
    notification.info({
      title: 'Notification Title',
      description: 'This is the content of the notification.',
    })
  })
})`

/** Static `info` shortcut. */
export const basicNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'basic',
  title: '基本',
  description: '最基础的 `info` 调用，打开一条右上角通知。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the notification box', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.info({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
        })
        state.textContent = 'opened'
      }, 'primary'),
      state,
    )
  },
}
