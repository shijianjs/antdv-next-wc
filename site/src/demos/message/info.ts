import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Display normal message'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    message.info('This is a normal message')
  })
})`

/** `message.info` shortcut. */
export const infoMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'info',
  title: '普通提示',
  description: '最常用的 `info` 静态方法，等价于 `open({type: "info", content})`。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Display normal message', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        window.antdwcMessage.info('This is a normal message')
        state.textContent = 'info opened'
      }, 'primary'),
      state,
    )
  },
}
