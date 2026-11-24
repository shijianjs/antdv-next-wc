import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
let timer = 0

const text = create('p', paragraph => { paragraph.textContent = 'Content of the modal' })
const panel = create('antdwc-modal', element => {
  element.open = false
  element.confirmLoading = false
  element.append(slot('title', 'Title'), text)
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal with async logic'
  button.addEventListener('click', () => {
    panel.open = true
    state.textContent = 'open=true'
  })
})

panel.addEventListener('antdwc-ok', () => {
  text.textContent = 'The modal will be closed after two seconds'
  panel.confirmLoading = true
  state.textContent = 'confirmLoading=true'
  clearTimeout(timer)
  timer = setTimeout(() => {
    panel.open = false
    panel.confirmLoading = false
    state.textContent = 'closed after async confirm'
  }, 2000)
})

panel.addEventListener('antdwc-cancel', () => {
  clearTimeout(timer)
  panel.confirmLoading = false
  panel.open = false
  state.textContent = 'cancel'
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** OK keeps the dialog open with a two-second loading state. */
export const asyncModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'async',
  title: '异步关闭',
  description: '点击 OK 后 confirmLoading 保持 2 秒，内容替换为提示文本，计时结束才关闭；取消会立即清理计时器。',
  code,
  render: () => {
    const state = stateLine()
    let timer = 0
    const text = create('p', (paragraph) => {
      paragraph.textContent = 'Content of the modal'
    })
    const panel = modal('Title', (element) => {
      element.append(text)
    })
    const trigger = actionButton('Open Modal with async logic', () => {
      panel.open = true
      state.textContent = 'open=true'
    }, 'primary')
    panel.addEventListener('antdwc-ok', () => {
      text.textContent = 'The modal will be closed after two seconds'
      panel.confirmLoading = true
      state.textContent = 'confirmLoading=true'
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        panel.open = false
        panel.confirmLoading = false
        state.textContent = 'closed after async confirm'
      }, 2000)
    })
    panel.addEventListener('antdwc-cancel', () => {
      window.clearTimeout(timer)
      panel.confirmLoading = false
      panel.open = false
      state.textContent = 'cancel'
    })
    return demoShell(trigger, panel, state)
  },
}
