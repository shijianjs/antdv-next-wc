import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
let opened = 0

function destroyAll() {
  window.antdwcModal.destroyAll()
  state.textContent = 'destroyed all after ' + opened
}

const trigger = create('antdwc-button', button => {
  button.textContent = 'Confirm'
  button.addEventListener('click', () => {
    opened = 0
    for (let i = 0; i < 3; i += 1) {
      setTimeout(() => {
        opened += 1
        window.antdwcModal.confirm({
          icon: h('span', { className: 'modal-demo-warn-icon' }, '!'),
          content: h('div', [
            h('p', 'Some descriptions'),
            h('antdwc-button', { onClick: destroyAll }, ['Click to destroy All']),
          ]),
          onOk: () => {},
          onCancel: () => {},
        })
        state.textContent = 'opened ' + opened
      }, i * 500)
    }
  })
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, state)
})`

/** Three staggered confirms, all removed by `destroyAll`. */
export const confirmRouterModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'confirm-router',
  title: '销毁确认对话框',
  description: '每 500ms 打开一个确认框，共 3 个；内容里的按钮调用 antdwcModal.destroyAll() 一次性清空，模拟路由切换。',
  code,
  render: () => {
    const state = stateLine('opened 0')
    let opened = 0
    const destroyAll = () => {
      window.antdwcModal.destroyAll()
      state.textContent = `destroyed all after ${opened}`
    }
    const trigger = actionButton('Confirm', () => {
      opened = 0
      for (let i = 0; i < 3; i += 1) {
        window.setTimeout(() => {
          opened += 1
          window.antdwcModal.confirm({
            icon: h('span', {className: 'modal-demo-warn-icon'}, '!'),
            content: h('div', [
              h('p', 'Some descriptions'),
              h('antdwc-button', {onClick: destroyAll}, ['Click to destroy All']),
            ]),
            onOk: () => {},
            onCancel: () => {},
          })
          state.textContent = `opened ${opened}`
        }, i * 500)
      }
    })
    return demoShell(trigger, state)
  },
}
