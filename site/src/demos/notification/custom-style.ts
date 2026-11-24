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
      description: 'This is the content of the notification.',
      class: 'custom-notification',
      style: {
        width: '600px',
      },
    })
  })
})`

/** Inline width plus a class on the notification card. */
export const customStyleNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'custom-style',
  title: '自定义样式',
  description: '`style` 设置宽度，`class` 落到通知卡片根节点，页面 CSS 再加绿色边框。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the notification box', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.open({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
          class: 'custom-notification',
          style: {
            width: '600px',
          },
        })
        state.textContent = 'opened; width=600px'
      }, 'primary'),
      state,
    )
  },
}
