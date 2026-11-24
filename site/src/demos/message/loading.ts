import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stateLine, stack} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Display loading message'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    const close = message.open({
      type: 'loading',
      content: 'Action in progress...',
      duration: 0,
    })
    setTimeout(() => {
      close()
      message.success('Loaded!')
    }, 2500)
  })
})`

/** A persistent loading message closed manually, then replaced by success. */
export const loadingMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'loading',
  title: '加载中',
  description: '`open({type: "loading", duration: 0})` 返回关闭函数，2.5 秒后手动关闭并提示成功。',
  code,
  render: () => {
    const state = stateLine('idle')
    return stack(
      button('Display loading message', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        state.textContent = 'loading'
        const close = window.antdwcMessage.open({
          type: 'loading',
          content: 'Action in progress...',
          duration: 0,
        })
        window.setTimeout(() => {
          close()
          window.antdwcMessage.success('Loaded!')
          state.textContent = 'loaded'
        }, 2500)
      }, 'primary'),
      state,
    )
  },
}
