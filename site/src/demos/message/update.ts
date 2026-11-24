import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage
const key = 'updatable'

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the message box'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    message.open({
      key,
      type: 'loading',
      content: 'Loading...',
    })
    setTimeout(() => {
      message.open({
        key,
        type: 'success',
        content: 'Loaded!',
        duration: 2,
      })
    }, 2000)
  })
})`

/** Reopening the same `key` replaces the content in place. */
export const updateMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'update',
  title: '更新消息内容',
  description: '用固定 `key` 二次 `open`，消息会原地从 loading 变为 success，不新增一条。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Open the message box', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        state.textContent = 'loading'
        window.antdwcMessage.open({
          key: 'updatable',
          type: 'loading',
          content: 'Loading...',
        })
        window.setTimeout(() => {
          window.antdwcMessage.open({
            key: 'updatable',
            type: 'success',
            content: 'Loaded!',
            duration: 2,
          })
          state.textContent = 'loaded'
        }, 2000)
      }, 'primary'),
      state,
    )
  },
}
