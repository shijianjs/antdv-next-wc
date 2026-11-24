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
    notification.open({
      title: 'Notification Title',
      description: 'This notification will not automatically close.',
      duration: 0,
    })
  })
})`

/** `duration: 0` keeps the notice open until destroyed. */
export const durationNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'duration',
  title: '自动关闭的延时',
  description: '`duration: 0` 关闭自动关闭，通知会一直保留，直到再次点击或手动关闭。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the notification box', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.open({
          title: 'Notification Title',
          description: 'This notification will not automatically close.',
          duration: 0,
        })
        state.textContent = 'opened; duration=0'
      }, 'primary'),
      state,
    )
  },
}
