import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import {h} from 'vue'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification
const h = window.h

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the notification box'
  element.addEventListener('click', () => {
    notification.destroy()
    notification.open({
      title: 'Notification Title',
      description: 'This is the content of the notification.',
      icon: h('span', {style: {color: '#108ee9', fontSize: '18px'}}, '☺'),
    })
  })
})`

/** `icon` is a VueNode, so a small VNode replaces the built-in icon. */
export const customIconNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'custom-icon',
  title: '自定义图标',
  description:
    '`icon` 接受 VNode；这里用 `h("span")` 画一个蓝色笑脸，替代默认类型图标（不引入 `@antdv-next/icons`）。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the notification box', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.open({
          title: 'Notification Title',
          description: 'This is the content of the notification.',
          icon: h('span', {style: {color: '#108ee9', fontSize: '18px'}}, '☺'),
        })
        state.textContent = 'opened with custom icon'
      }, 'primary'),
      state,
    )
  },
}
