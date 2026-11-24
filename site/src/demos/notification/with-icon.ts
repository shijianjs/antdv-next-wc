import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {row} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification

function open(type) {
  notification.destroy()
  notification.open({
    type,
    title: 'Notification Title',
    description: 'This is the content of the notification.',
  })
}

return create('antdwc-flex', element => {
  element.gap = 'small'
  element.wrap = true
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Success'
      button.addEventListener('click', () => open('success'))
    }),
    create('antdwc-button', button => {
      button.textContent = 'Info'
      button.addEventListener('click', () => open('info'))
    }),
    create('antdwc-button', button => {
      button.textContent = 'Warning'
      button.addEventListener('click', () => open('warning'))
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Error'
      button.addEventListener('click', () => open('error'))
    }),
  )
})`

/** The four built-in notification types. */
export const withIconNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'with-icon',
  title: '带有图标的通知提醒框',
  description: '`type` 决定左侧图标与颜色；success / info / warning / error 分别打开一条通知。',
  code,
  render: () => row(
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.textContent = 'Success'
      element.addEventListener('click', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.success({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
        })
      })
    }),
    create('antdwc-button', (element) => {
      element.textContent = 'Info'
      element.addEventListener('click', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.info({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
        })
      })
    }),
    create('antdwc-button', (element) => {
      element.textContent = 'Warning'
      element.addEventListener('click', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.warning({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
        })
      })
    }),
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.textContent = 'Error'
      element.addEventListener('click', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.error({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
        })
      })
    }),
  ),
}
