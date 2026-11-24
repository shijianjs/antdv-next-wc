import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, row, stack} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification

const defaultStyles = {
  root: {
    backgroundColor: '#f6ffed',
    border: '2px solid #95de64',
    borderRadius: '16px',
    boxShadow: '4px 4px 0 #d9f7be',
  },
  icon: {color: '#237804'},
  title: {color: '#237804', fontWeight: 600},
  description: {color: '#3f6600'},
}

const shared = {
  title: 'Notification Title',
  description: 'This is a notification description.',
  duration: 0,
}

function openDefault() {
  notification.destroy()
  notification.info({
    ...shared,
    styles: defaultStyles,
  })
}

function openError() {
  notification.destroy()
  notification.error({
    ...shared,
    type: 'error',
    styles: () => ({
      ...defaultStyles,
      root: {
        ...defaultStyles.root,
        backgroundColor: '#fff2f0',
        borderColor: '#ffccc7',
        boxShadow: '4px 4px 0 #ffccc7',
      },
      icon: {color: '#cf1322'},
      title: {color: '#cf1322'},
      description: {color: '#5c0011'},
    }),
  })
}

return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Default Notification'
      button.addEventListener('click', openDefault)
    }),
    create('antdwc-button', button => {
      button.textContent = 'Error Notification'
      button.addEventListener('click', openError)
    }),
  )
})`

/** Semantic `styles` as an object and a callback that branches on type. */
export const styleClassNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description:
    '`styles` 传对象或函数：默认通知统一绿色主题，错误通知在函数里换成红色根节点、图标、标题和描述。',
  code,
  render: () => {
    const defaultStyles = {
      root: {
        backgroundColor: '#f6ffed',
        border: '2px solid #95de64',
        borderRadius: '16px',
        boxShadow: '4px 4px 0 #d9f7be',
      },
      icon: {color: '#237804'},
      title: {color: '#237804', fontWeight: 600},
      description: {color: '#3f6600'},
    }
    const shared = {
      title: 'Notification Title',
      description: 'This is a notification description.',
      duration: 0 as const,
    }
    const openDefault = () => {
      window.antdwcNotification.destroy()
      window.antdwcNotification.info({
        ...shared,
        styles: defaultStyles,
      })
    }
    const openError = () => {
      window.antdwcNotification.destroy()
      window.antdwcNotification.error({
        ...shared,
        type: 'error',
        styles: () => ({
          ...defaultStyles,
          root: {
            ...defaultStyles.root,
            backgroundColor: '#fff2f0',
            borderColor: '#ffccc7',
            boxShadow: '4px 4px 0 #ffccc7',
          },
          icon: {color: '#cf1322'},
          title: {color: '#cf1322'},
          description: {color: '#5c0011'},
        }),
      })
    }
    return stack(
      row(
        button('Default Notification', openDefault, 'primary'),
        button('Error Notification', openError),
      ),
    )
  },
}
