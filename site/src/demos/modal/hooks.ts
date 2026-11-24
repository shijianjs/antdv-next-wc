import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
const content = () => h('div', [
  h('p', 'Reachable: Light!'),
  h('p', 'Unreachable: undefined!'),
])
const config = { title: 'Use Hook!', content }

const confirm = create('antdwc-button', button => {
  button.textContent = 'Confirm'
  button.addEventListener('click', () => {
    window.antdwcModal.confirm({
      ...config,
      onOk: () => { state.textContent = 'Confirmed: true' },
      onCancel: () => { state.textContent = 'Confirmed: false' },
    })
    state.textContent = 'confirm open'
  })
})

const warning = create('antdwc-button', button => {
  button.textContent = 'Warning'
  button.addEventListener('click', () => {
    window.antdwcModal.warning(config)
    state.textContent = 'warning open'
  })
})

const info = create('antdwc-button', button => {
  button.textContent = 'Info'
  button.addEventListener('click', () => {
    window.antdwcModal.info(config)
    state.textContent = 'info open'
  })
})

const error = create('antdwc-button', button => {
  button.textContent = 'Error'
  button.addEventListener('click', () => {
    window.antdwcModal.error(config)
    state.textContent = 'error open'
  })
})

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(confirm, warning, info, error)
})

state.textContent = 'context=Light unreachable=undefined'

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, state)
})`

/**
 * Modal hooks need a Vue context holder, which a custom element cannot carry.
 * The WC equivalent is the framework-neutral `antdwcModal` service.
 */
export const hooksModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'hooks',
  title: '使用 hooks 获得上下文',
  description: 'WC 没有 Vue contextHolder，改用全局 antdwcModal 打开 confirm / warning / info / error；上下文内容固定为 Light 与 undefined。',
  code,
  render: () => {
    const state = stateLine('context=Light unreachable=undefined')
    const content = () => h('div', [
      h('p', 'Reachable: Light!'),
      h('p', 'Unreachable: undefined!'),
    ])
    const config = {title: 'Use Hook!', content}
    const confirm = actionButton('Confirm', () => {
      window.antdwcModal.confirm({
        ...config,
        onOk: () => {
          state.textContent = 'Confirmed: true'
        },
        onCancel: () => {
          state.textContent = 'Confirmed: false'
        },
      })
      state.textContent = 'confirm open'
    })
    const warning = actionButton('Warning', () => {
      window.antdwcModal.warning(config)
      state.textContent = 'warning open'
    })
    const info = actionButton('Info', () => {
      window.antdwcModal.info(config)
      state.textContent = 'info open'
    })
    const error = actionButton('Error', () => {
      window.antdwcModal.error(config)
      state.textContent = 'error open'
    })
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(confirm, warning, info, error)
    })
    return demoShell(actions, state)
  },
}
