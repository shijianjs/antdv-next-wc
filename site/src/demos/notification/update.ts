import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification
const key = 'updatable'

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the notification box'
  element.addEventListener('click', () => {
    notification.destroy()
    notification.open({
      key,
      title: 'Notification Title',
      description: 'description.',
    })
    setTimeout(() => {
      notification.open({
        key,
        title: 'New Title',
        description: 'New description.',
      })
    }, 1000)
  })
})`

/** Reopening the same `key` updates the existing notice after one second. */
export const updateNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'update',
  title: '更新消息内容',
  description: '1 秒后用同一个 `key` 再次 `open`，标题和描述原地更新，不新增卡片。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the notification box', () => {
        window.antdwcNotification.destroy()
        state.textContent = 'first opened'
        window.antdwcNotification.open({
          key: 'updatable',
          title: 'Notification Title',
          description: 'description.',
        })
        window.setTimeout(() => {
          window.antdwcNotification.open({
            key: 'updatable',
            title: 'New Title',
            description: 'New description.',
          })
          state.textContent = 'updated'
        }, 1000)
      }, 'primary'),
      state,
    )
  },
}
