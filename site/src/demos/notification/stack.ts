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
    for (let index = 0; index < 5; index += 1) {
      notification.open({
        title: 'Notification Title ' + (index + 1),
        description: 'This is the content of the notification.',
        duration: false,
      })
    }
  })
})`

/**
 * Static service uses the component default stack (threshold 3). The Vue hook's
 * `stack` option is not exposed by `notification.config`, so this demo does not
 * fake a threshold control.
 */
export const stackNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'stack',
  title: '堆叠',
  description:
    '同时打开 5 条通知，默认堆叠阈值 3：前 2 条展开，后 3 条收起到堆叠层。静态服务未暴露 `stack` 配置，故不提供运行时开关。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the notification box', () => {
        window.antdwcNotification.destroy()
        for (let index = 0; index < 5; index += 1) {
          window.antdwcNotification.open({
            title: `Notification Title ${index + 1}`,
            description: 'This is the content of the notification.',
            duration: false,
          })
        }
        state.textContent = '5 notifications; default stack'
      }, 'primary'),
      state,
    )
  },
}
