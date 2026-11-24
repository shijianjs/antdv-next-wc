import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const panel = create('antdwc-modal', element => {
  element.open = false
  element.okButtonProps = { disabled: true }
  element.cancelButtonProps = { disabled: true }
  element.append(slot('title', 'Basic Modal'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  }
})

panel.addEventListener('antdwc-cancel', () => {
  panel.open = false
  state.textContent = 'cancel (close icon or mask)'
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal with customized button props'
  button.addEventListener('click', () => {
    panel.open = true
    state.textContent = 'ok/cancel disabled'
  })
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** Both default footer buttons are disabled through button props. */
export const buttonPropsModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'button-props',
  title: '自定义页脚按钮属性',
  description: 'okButtonProps 与 cancelButtonProps 同时 disabled，底部两个按钮不可点，只能通过关闭图标或遮罩退出。',
  code,
  render: () => {
    const state = stateLine('ok/cancel disabled')
    const panel = modal('Basic Modal', (element) => {
      element.okButtonProps = {disabled: true}
      element.cancelButtonProps = {disabled: true}
      element.append(...paragraphs())
    })
    panel.addEventListener('antdwc-cancel', () => {
      panel.open = false
      state.textContent = 'cancel (close icon or mask)'
    })
    const trigger = actionButton('Open Modal with customized button props', () => {
      panel.open = true
      state.textContent = 'ok/cancel disabled'
    }, 'primary')
    return demoShell(trigger, panel, state)
  },
}
