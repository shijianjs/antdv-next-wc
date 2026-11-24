import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const info = create('antdwc-button', button => {
  button.textContent = 'Info'
  button.addEventListener('click', () => {
    window.antdwcModal.info({
      title: 'This is a notification message',
      content: h('div', [
        h('p', 'some messages...some messages...'),
        h('p', 'some messages...some messages...'),
      ]),
      onOk: () => {},
    })
    state.textContent = 'static info'
  })
})

const success = create('antdwc-button', button => {
  button.textContent = 'Success'
  button.addEventListener('click', () => {
    window.antdwcModal.success({
      content: 'some messages...some messages...',
    })
    state.textContent = 'static success'
  })
})

const error = create('antdwc-button', button => {
  button.textContent = 'Error'
  button.addEventListener('click', () => {
    window.antdwcModal.error({
      title: 'This is an error message',
      content: 'some messages...some messages...',
    })
    state.textContent = 'static error'
  })
})

const warning = create('antdwc-button', button => {
  button.textContent = 'Warning'
  button.addEventListener('click', () => {
    window.antdwcModal.warning({
      title: 'This is a warning message',
      content: 'some messages...some messages...',
    })
    state.textContent = 'static warning'
  })
})

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(info, success, error, warning)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, state)
})`

/** Static info / success / error / warning dialogs from the WC service. */
export const staticInfoModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'static-info',
  title: '静态方法',
  description: 'antdwcModal 的 info / success / error / warning 直接挂到 body，不需要 Vue 上下文；状态行记录最近一次调用。',
  code,
  render: () => {
    const state = stateLine('static=none')
    const info = actionButton('Info', () => {
      window.antdwcModal.info({
        title: 'This is a notification message',
        content: h('div', [
          h('p', 'some messages...some messages...'),
          h('p', 'some messages...some messages...'),
        ]),
        onOk: () => {},
      })
      state.textContent = 'static info'
    })
    const success = actionButton('Success', () => {
      window.antdwcModal.success({content: 'some messages...some messages...'})
      state.textContent = 'static success'
    })
    const error = actionButton('Error', () => {
      window.antdwcModal.error({
        title: 'This is an error message',
        content: 'some messages...some messages...',
      })
      state.textContent = 'static error'
    })
    const warning = actionButton('Warning', () => {
      window.antdwcModal.warning({
        title: 'This is a warning message',
        content: 'some messages...some messages...',
      })
      state.textContent = 'static warning'
    })
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(info, success, error, warning)
    })
    return demoShell(actions, state)
  },
}
