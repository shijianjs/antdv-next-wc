import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Display a loading indicator'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    message.open({
      type: 'loading',
      content: 'Loading...',
      duration: 2.5,
    }).then(() => {
      message.success('Loading finished')
      return message.info('Loading finished is finished')
    })
  })
})`

/** `open()` returns a thenable that resolves after the message closes. */
export const thenableMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'thenable',
  title: 'Thenable',
  description: '`open()` 返回值可 `.then`，消息关闭后依次切换为成功和普通提示。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Display a loading indicator', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        state.textContent = 'loading'
        window.antdwcMessage.open({
          type: 'loading',
          content: 'Loading...',
          duration: 2.5,
        }).then(() => {
          window.antdwcMessage.success('Loading finished')
          state.textContent = 'success'
          return window.antdwcMessage.info('Loading finished is finished')
        })
        window.setTimeout(() => {
          state.textContent = 'info'
        }, 3000)
      }, 'primary'),
      state,
    )
  },
}
