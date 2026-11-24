import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const panel = create('antdwc-modal', element => {
  element.open = false
  element.append(slot('title', 'Modal'))
  element.append(slot('okText', '确定'))
  element.append(slot('cancelText', '取消'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'Bla bla ...' }))
  }
})

const hide = (reason) => {
  panel.open = false
  state.textContent = 'closed by ' + reason
}

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Modal'
  button.addEventListener('click', () => {
    panel.open = true
    state.textContent = 'open=true'
  })
})

panel.addEventListener('antdwc-ok', () => hide('okText'))
panel.addEventListener('antdwc-cancel', () => hide('cancelText'))

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** OK / Cancel labels come from slots instead of props. */
export const localeModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'locale',
  title: '国际化',
  description: '用 okText / cancelText 插槽把默认按钮改为“确定 / 取消”，点击任一按钮都关闭并记录来源。',
  code,
  render: () => {
    const state = stateLine()
    const panel = modal('Modal', (element) => {
      element.append(slot('okText', '确定'), slot('cancelText', '取消'))
      element.append(...['Bla bla ...', 'Bla bla ...', 'Bla bla ...'].map(text => create('p', (paragraph) => {
        paragraph.textContent = text
      })))
    })
    const hide = (reason: string) => {
      panel.open = false
      state.textContent = `closed by ${reason}`
    }
    panel.addEventListener('antdwc-ok', () => hide('okText'))
    panel.addEventListener('antdwc-cancel', () => hide('cancelText'))
    const trigger = actionButton('Modal', () => {
      panel.open = true
      state.textContent = 'open=true'
    }, 'primary')
    return demoShell(trigger, panel, state)
  },
}
