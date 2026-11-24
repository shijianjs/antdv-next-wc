import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack, stateLine} from './shared'
import {h} from 'vue'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification
const h = window.h
const key = 'open' + Date.now()

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the notification box'
  element.addEventListener('click', () => {
    notification.destroy()
    notification.open({
      key,
      title: 'Notification Title',
      description: 'This is the content of the notification.',
      actions: h('div', [
        h('button', {
          type: 'button',
          class: 'notification-demo-action',
          onClick: () => notification.destroy(),
        }, 'Destroy All'),
        h('button', {
          type: 'button',
          class: 'notification-demo-action notification-demo-action-primary',
          onClick: () => notification.destroy(key),
        }, 'Close'),
      ]),
    })
  })
})`

/** `actions` accepts VNodes; here two plain buttons close all or this key. */
export const withBtnNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'with-btn',
  title: '自定义操作按钮',
  description:
    '`actions` 传 VNode：用 `h` 组合两个按钮，分别销毁全部通知和当前 key。Vue 侧用 `h`，WC 侧不依赖组件实例。',
  code,
  render: () => {
    const key = `open${Date.now()}`
    const state = stateLine('idle')
    return stack(
      create('antdwc-button', (element) => {
        element.type = 'primary'
        element.textContent = 'Open the notification box'
        element.addEventListener('click', () => {
          window.antdwcNotification.destroy()
          window.antdwcNotification.open({
            key,
            title: 'Notification Title',
            description: 'This is the content of the notification.',
            actions: h('div', [
              h('button', {
                type: 'button',
                class: 'notification-demo-action',
                onClick: () => window.antdwcNotification.destroy(),
              }, 'Destroy All'),
              h('button', {
                type: 'button',
                class: 'notification-demo-action notification-demo-action-primary',
                onClick: () => window.antdwcNotification.destroy(key),
              }, 'Close'),
            ]),
          })
          state.textContent = `opened key=${key}`
        })
      }),
      state,
    )
  },
}
