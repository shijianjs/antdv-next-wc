import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, row, stack, stateLine} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification

function open(pauseOnHover) {
  notification.destroy()
  notification.open({
    title: 'Notification Title',
    description: 'This is the content of the notification.',
    showProgress: true,
    pauseOnHover,
  })
}

return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Pause on hover'
      button.addEventListener('click', () => open(true))
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = "Don't pause on hover"
      button.addEventListener('click', () => open(false))
    }),
  )
})`

/** Progress bar with and without hover pause. */
export const showWithProgressNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'show-with-progress',
  title: '显示自动关闭通知框的进度条',
  description: '`showProgress: true` 显示倒计时进度条；`pauseOnHover` 决定悬停时是否暂停。',
  code,
  render: () => {
    const state = stateLine('idle')
    const open = (pauseOnHover: boolean) => {
      window.antdwcNotification.destroy()
      window.antdwcNotification.open({
        title: 'Notification Title',
        description: 'This is the content of the notification.',
        showProgress: true,
        pauseOnHover,
      })
      state.textContent = `pauseOnHover=${pauseOnHover}`
    }
    return stack(
      row(
        button('Pause on hover', () => open(true), 'primary'),
        button("Don't pause on hover", () => open(false), 'primary'),
      ),
      state,
    )
  },
}
