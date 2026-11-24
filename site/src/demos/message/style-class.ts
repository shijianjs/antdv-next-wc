import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, row, stack} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage

const shared = {
  duration: 0,
  content: 'This is a message with semantic styles',
}

function openDefault() {
  message.destroy(); message.config({stack: false})
  message.open({
    ...shared,
    styles: {
      root: {backgroundColor: '#f6ffed', border: '1px solid #95de64'},
      icon: {color: '#237804'},
    },
  })
}

function openError() {
  message.destroy(); message.config({stack: false})
  message.open({
    ...shared,
    type: 'error',
    styles: () => ({
      root: {backgroundColor: '#fff2f0', border: '1px solid #ffccc7'},
      icon: {color: '#cf1322'},
    }),
  })
}

return create('antdwc-flex', element => {
  element.gap = 'middle'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Default Message'
      button.addEventListener('click', openDefault)
    }),
    create('antdwc-button', button => {
      button.textContent = 'Error Message'
      button.addEventListener('click', openError)
    }),
  )
})`

/** Semantic `styles` as an object and a callback. */
export const styleClassMessageDemo: DemoDefinition = {
  component: 'message',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description:
    '`styles` 可以传对象，也可以传按消息类型计算的函数；这里分别演示普通消息和错误消息的根节点、图标样式。',
  code,
  render: () => {
    const shared = {
      duration: 0,
      content: 'This is a message with semantic styles',
    }
    const openDefault = () => {
      window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
      window.antdwcMessage.open({
        ...shared,
        styles: {
          root: {backgroundColor: '#f6ffed', border: '1px solid #95de64'},
          icon: {color: '#237804'},
        },
      })
    }
    const openError = () => {
      window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
      window.antdwcMessage.open({
        ...shared,
        type: 'error',
        styles: () => ({
          root: {backgroundColor: '#fff2f0', border: '1px solid #ffccc7'},
          icon: {color: '#cf1322'},
        }),
      })
    }
    return stack(
      row(
        button('Default Message', openDefault, 'primary'),
        button('Error Message', openError),
      ),
    )
  },
}
