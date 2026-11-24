import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './notification-demo.css'

const COLOR_BG = 'linear-gradient(135deg, #6253e1, #04befe)'

const code = `const notification = window.antdwcNotification
const COLOR_BG = 'linear-gradient(135deg, #6253e1, #04befe)'

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Show custom progress color'
  element.style.background = COLOR_BG
  element.style.borderColor = 'transparent'
  element.addEventListener('click', () => {
    notification.destroy()
    notification.open({
      title: 'Customize progress bar color',
      description: 'You can use component token to customize the progress bar color',
      showProgress: true,
      duration: 20,
      styles: {
        progress: {background: COLOR_BG},
      },
    })
  })
})`

/**
 * The Vue demo sets the `Notification.progressBg` component token. The static
 * service has no ConfigProvider here, so the same gradient goes through the
 * semantic `progress` style, which is the closest WC surface.
 */
export const progressColorNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'progress-color',
  title: '自定义进度条颜色',
  description:
    'WC 服务不走 `ConfigProvider` token，改用语义样式 `styles.progress` 设置同一渐变；按钮本身也复用该渐变。',
  code,
  render: () => {
    const state = stateLine('progressBg=linear-gradient(...)')
    return stack(
      create('antdwc-button', (element) => {
        element.type = 'primary'
        element.textContent = 'Show custom progress color'
        element.style.background = COLOR_BG
        element.style.borderColor = 'transparent'
        element.addEventListener('click', () => {
          window.antdwcNotification.destroy()
          window.antdwcNotification.open({
            title: 'Customize progress bar color',
            description: 'You can use component token to customize the progress bar color',
            showProgress: true,
            duration: 20,
            styles: {
              progress: {background: COLOR_BG},
            },
          })
          state.textContent = 'opened with gradient progress'
        })
      }),
      state,
    )
  },
}
