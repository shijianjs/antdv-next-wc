import {h} from 'vue'
import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

function customFooter({ extra }) {
  return h('div', { style: { display: 'flex', gap: '8px' } }, [
    h('antdwc-button', { onClick: () => { panel.open = false } }, ['Custom Button']),
    h(extra.CancelBtn),
    h(extra.OkBtn),
  ])
}

const panel = create('antdwc-modal', element => {
  element.open = false
  element.footer = customFooter
  element.append(slot('title', 'Title'))
  for (let i = 0; i < 5; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  }
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal'
  button.addEventListener('click', () => { panel.open = true; state.textContent = 'open=true' })
})

const confirm = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal Confirm'
  button.addEventListener('click', () => {
    window.antdwcModal.confirm({
      title: 'Confirm',
      content: 'Bla bla ...',
      footer: customFooter,
      onOk: () => { state.textContent = 'confirm ok' },
      onCancel: () => { state.textContent = 'confirm cancel' },
    })
  })
})

panel.addEventListener('antdwc-cancel', () => { panel.open = false; state.textContent = 'cancel' })

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(trigger, confirm)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, panel, state)
})`

/** `footer` as a render function so the demo can wrap the built-in buttons. */
export const footerRenderModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'footer-render',
  title: '自定义页脚渲染函数',
  description: 'footer 设为函数，接收 extra.OkBtn / extra.CancelBtn 并插入自定义按钮；静态 confirm 复用同一个页脚函数。',
  code,
  render: () => {
    const state = stateLine()
    const panel = modal('Title', (element) => {
      element.append(...paragraphs([
        'Some contents...',
        'Some contents...',
        'Some contents...',
        'Some contents...',
        'Some contents...',
      ]))
    })
    const customFooter = ({extra}: {extra: {OkBtn: unknown; CancelBtn: unknown}}) => h('div', {
      style: {display: 'flex', gap: '8px'},
    }, [
      h('antdwc-button', {onClick: () => {
        panel.open = false
        state.textContent = 'custom button'
      }}, ['Custom Button']),
      h(extra.CancelBtn as never),
      h(extra.OkBtn as never),
    ])
    panel.footer = customFooter as never
    const trigger = actionButton('Open Modal', () => {
      panel.open = true
      state.textContent = 'open=true'
    }, 'primary')
    const confirm = actionButton('Open Modal Confirm', () => {
      window.antdwcModal.confirm({
        title: 'Confirm',
        content: 'Bla bla ...',
        footer: customFooter as never,
        onOk: () => {
          state.textContent = 'confirm ok'
        },
        onCancel: () => {
          state.textContent = 'confirm cancel'
        },
      })
    }, 'primary')
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(trigger, confirm)
    })
    panel.addEventListener('antdwc-cancel', () => {
      panel.open = false
      state.textContent = 'cancel'
    })
    return demoShell(actions, panel, state)
  },
}
