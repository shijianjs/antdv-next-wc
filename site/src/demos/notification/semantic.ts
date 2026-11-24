import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import {h} from 'vue'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification
const h = window.h

const styles = {
  root: {
    backgroundColor: '#f6ffed',
    border: '2px solid #95de64',
    borderRadius: '16px',
  },
  icon: {color: '#237804'},
  title: {color: '#237804', fontWeight: 600},
  description: {color: '#3f6600'},
  actions: {color: '#237804'},
}

const actions = h('button', {
  type: 'button',
  class: 'notification-demo-action notification-demo-action-primary',
  onClick: () => notification.destroy(),
}, 'My Button')

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Open semantic notifications'
      button.addEventListener('click', () => {
        notification.destroy()
        notification.open({
          key: 'semantic-notification-1',
          type: 'success',
          title: 'Hello World!',
          description: 'Hello World?',
          duration: 0,
          actions,
          styles,
        })
        notification.open({
          key: 'semantic-notification-2',
          type: 'info',
          title: 'Welcome back!',
          description: 'This is another notification.',
          duration: 0,
          showProgress: true,
          styles: {
            ...styles,
            progress: {background: 'linear-gradient(135deg, #6253e1, #04befe)'},
          },
        })
      })
    }),
    create('div', row => {
      row.className = 'notification-demo-legend'
      row.append('root · icon · title · description · actions · progress')
    }),
  )
})`

/**
 * The Vue demo renders the internal list component. The static service cannot
 * reach it, so two real notifications demonstrate the same public slots.
 */
export const semanticNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: '_semantic',
  title: '语义化结构',
  description:
    '内部列表不可用，改用两条真实通知演示 `root` / `icon` / `title` / `description` / `actions` / `progress` 样式槽位。',
  code,
  render: () => {
    const styles = {
      root: {
        backgroundColor: '#f6ffed',
        border: '2px solid #95de64',
        borderRadius: '16px',
      },
      icon: {color: '#237804'},
      title: {color: '#237804', fontWeight: 600},
      description: {color: '#3f6600'},
      actions: {color: '#237804'},
    }
    const actions = h('button', {
      type: 'button',
      class: 'notification-demo-action notification-demo-action-primary',
      onClick: () => window.antdwcNotification.destroy(),
    }, 'My Button')
    const state = stateLine('idle')
    return stack(
      button('Open semantic notifications', () => {
        window.antdwcNotification.destroy()
        window.antdwcNotification.open({
          key: 'semantic-notification-1',
          type: 'success',
          title: 'Hello World!',
          description: 'Hello World?',
          duration: 0,
          actions,
          styles,
        })
        window.antdwcNotification.open({
          key: 'semantic-notification-2',
          type: 'info',
          title: 'Welcome back!',
          description: 'This is another notification.',
          duration: 0,
          showProgress: true,
          styles: {
            ...styles,
            progress: {background: 'linear-gradient(135deg, #6253e1, #04befe)'},
          },
        })
        state.textContent = '2 semantic notifications'
      }, 'primary'),
      state,
      create('div', (element) => {
        element.className = 'notification-demo-legend'
        element.textContent = 'root · icon · title · description · actions · progress'
      }),
    )
  },
}
