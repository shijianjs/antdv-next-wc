import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './message-demo.css'

const code = `const message = window.antdwcMessage

return create('antdwc-button', element => {
  element.type = 'primary'
  element.textContent = 'Open the message box'
  element.addEventListener('click', () => {
    message.destroy(); message.config({stack: false})
    message.open({
      content: 'This is a message with custom style',
      class: 'custom-message',
      style: {
        marginTop: '20vh',
      },
    })
  })
})`

/** Inline style plus a class on the message root. */
export const customStyleMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'custom-style',
  title: '自定义样式',
  description: '`style` 控制单条消息的位置，`class` 落到消息根节点，由页面 CSS 补充边框和底色。',
  code,
  render: () => create('antdwc-button', (element) => {
    element.type = 'primary'
    element.textContent = 'Open the message box'
    element.addEventListener('click', () => {
      window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
      window.antdwcMessage.open({
        content: 'This is a message with custom style',
        class: 'custom-message',
        style: {
          marginTop: '20vh',
        },
      })
    })
  }),
}
