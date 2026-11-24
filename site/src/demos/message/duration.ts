import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './message-demo.css'

const code = `const message = window.antdwcMessage

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Display a loading message for 10s'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    message.open({
      type: 'loading',
      content: 'Action in progress...',
      duration: 10,
    })
  })
})`

/** Explicit duration in seconds. */
export const durationMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'duration',
  title: '修改时长',
  description: '`duration: 10` 让消息停留 10 秒，默认是 3 秒。',
  code,
  render: () => create('antdwc-button', (element) => {
    element.type = 'primary'
    element.textContent = 'Display a loading message for 10s'
    element.addEventListener('click', () => {
      window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
      window.antdwcMessage.open({
        type: 'loading',
        content: 'Action in progress...',
        duration: 10,
      })
    })
  }),
}
