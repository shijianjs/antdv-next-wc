import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, paragraphs, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const panel = create('antdwc-modal', element => {
  element.open = false
  element.closable = { 'aria-label': 'Custom Close Button' }
  element.append(slot('title', 'Basic Modal'))
  for (let i = 0; i < 3; i += 1) {
    element.append(create('p', paragraph => { paragraph.textContent = 'Some contents...' }))
  }
})

function applyOpen(open) {
  panel.open = open
  state.textContent = 'open=' + open
}

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Modal'
  button.addEventListener('click', () => applyOpen(true))
})

panel.addEventListener('antdwc-ok', () => applyOpen(false))
panel.addEventListener('antdwc-cancel', () => applyOpen(false))
panel.addEventListener('antdwc-update-open', event => applyOpen(Boolean(event.detail)))
state.textContent = 'open=false'

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** Basic controlled modal, closed from OK, cancel, close icon or mask. */
export const basicModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'basic',
  title: '基本',
  description: '按钮打开受控 Modal；OK、Cancel、右上角关闭与遮罩点击都通过 ok / cancel / update-open 回写 open。',
  code,
  render: () => {
    const state = stateLine()
    const panel = modal('Basic Modal', (element) => {
      element.closable = {'aria-label': 'Custom Close Button'}
      element.append(...paragraphs())
    })
    const applyOpen = (open: boolean) => {
      panel.open = open
      state.textContent = `open=${open}`
    }
    panel.addEventListener('antdwc-ok', () => applyOpen(false))
    panel.addEventListener('antdwc-update-open', (event) => applyOpen(Boolean((event as CustomEvent).detail)))
    const trigger = actionButton('Open Modal', () => applyOpen(true), 'primary')
    return demoShell(trigger, panel, state)
  },
}
