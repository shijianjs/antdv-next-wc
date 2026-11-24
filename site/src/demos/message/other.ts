import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {row} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage

function makeButton(type, label) {
  return create('antdwc-button', element => {
    element.type = type
    element.textContent = label
    element.addEventListener('click', () => {
      message.destroy(); message.config({stack: false})
      message[label.toLowerCase()]('This is a ' + label + ' message')
    })
  })
}

return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.align = 'center'
  element.wrap = true
  element.append(
    makeButton('primary', 'Success'),
    makeButton('primary', 'Error'),
    makeButton('primary', 'Warning'),
  )
})`

/** Static success / error / warning methods. */
export const otherMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'other',
  title: '其他提示类型',
  description: '`success` / `error` / `warning` 三种静态方法，点击后替换上一条消息。',
  code,
  render: () => row(
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.textContent = 'Success'
      element.addEventListener('click', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        window.antdwcMessage.success('This is a success message')
      })
    }),
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.textContent = 'Error'
      element.addEventListener('click', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        window.antdwcMessage.error('This is an error message')
      })
    }),
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.textContent = 'Warning'
      element.addEventListener('click', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        window.antdwcMessage.warning('This is a warning message')
      })
    }),
  ),
}
