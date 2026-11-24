import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './message-demo.css'

const code = `const message = window.antdwcMessage

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Display normal message'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    message.info('Hello, Antdv Next!')
  })
})`

/**
 * WC service equivalent of the Vue `useMessage` hook. There is no scoped
 * context holder: message renders into `document.body`, so the demo calls the
 * static service directly.
 */
export const hooksMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'hooks',
  title: 'Hooks 调用',
  description:
    'WC 服务没有 Vue 的 contextHolder，改为直接调用 `antdwcMessage.info`；消息挂载在 body 上，API 与静态调用一致。',
  code,
  render: () => create('antdwc-button', (element) => {
    element.type = 'primary'
    element.textContent = 'Display normal message'
    element.addEventListener('click', () => {
      window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
      window.antdwcMessage.info('Hello, Antdv Next!')
    })
  }),
}
