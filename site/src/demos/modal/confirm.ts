import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
const icon = () => h('span', { className: 'modal-demo-warn-icon' }, '!')

const confirm = create('antdwc-button', button => {
  button.textContent = 'Confirm'
  button.addEventListener('click', () => {
    window.antdwcModal.confirm({
      title: 'Do you want to delete these items?',
      icon: icon(),
      content: 'Some descriptions',
      onOk: () => { state.textContent = 'confirm ok' },
      onCancel: () => { state.textContent = 'confirm cancel' },
    })
    state.textContent = 'confirm open'
  })
})

const promiseConfirm = create('antdwc-button', button => {
  button.textContent = 'With Confirm'
  button.addEventListener('click', () => {
    window.antdwcModal.confirm({
      title: 'Do you want to delete these items?',
      icon: icon(),
      content: 'When clicked the OK button, this dialog will be closed after 1 second',
      onOk: () => new Promise((resolve, reject) => {
        setTimeout(() => {
          state.textContent = 'promise settled'
          ;(Math.random() > 0.5 ? resolve : reject)(undefined)
        }, 1000)
      }).catch(() => {
        state.textContent = 'promise rejected'
      }),
      onCancel: () => {},
    })
    state.textContent = 'promise confirm open'
  })
})

const deleteConfirm = create('antdwc-button', button => {
  button.type = 'dashed'
  button.textContent = 'Delete'
  button.addEventListener('click', () => {
    window.antdwcModal.confirm({
      title: 'Are you sure delete this task?',
      icon: icon(),
      content: 'Some descriptions',
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk: () => { state.textContent = 'delete ok' },
      onCancel: () => { state.textContent = 'delete cancel' },
    })
    state.textContent = 'delete confirm open'
  })
})

const propsConfirm = create('antdwc-button', button => {
  button.type = 'dashed'
  button.textContent = 'With extra props'
  button.addEventListener('click', () => {
    window.antdwcModal.confirm({
      title: 'Are you sure delete this task?',
      icon: icon(),
      content: 'Some descriptions',
      okText: 'Yes',
      okType: 'danger',
      okButtonProps: { disabled: true },
      cancelText: 'No',
      onOk: () => { state.textContent = 'props ok' },
      onCancel: () => { state.textContent = 'props cancel' },
    })
    state.textContent = 'disabled ok button'
  })
})

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(confirm, promiseConfirm, deleteConfirm, propsConfirm)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, state)
})`

/** Four static confirmation patterns, including a promise-returning OK. */
export const confirmModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'confirm',
  title: '静态确认对话框',
  description: 'antdwcModal.confirm 覆盖普通确认、onOk 返回 Promise、danger 文案与 disabled OK 按钮四种配置。',
  code,
  render: () => {
    const state = stateLine('confirm=none')
    const icon = () => h('span', {className: 'modal-demo-warn-icon'}, '!')
    const confirm = actionButton('Confirm', () => {
      window.antdwcModal.confirm({
        title: 'Do you want to delete these items?',
        icon: icon(),
        content: 'Some descriptions',
        onOk: () => {
          state.textContent = 'confirm ok'
        },
        onCancel: () => {
          state.textContent = 'confirm cancel'
        },
      })
      state.textContent = 'confirm open'
    })
    const promiseConfirm = actionButton('With Confirm', () => {
      window.antdwcModal.confirm({
        title: 'Do you want to delete these items?',
        icon: icon(),
        content: 'When clicked the OK button, this dialog will be closed after 1 second',
        onOk: () => new Promise((resolve, reject) => {
          window.setTimeout(() => {
            state.textContent = 'promise settled'
            ;(Math.random() > 0.5 ? resolve : reject)(undefined)
          }, 1000)
        }).catch(() => {
          state.textContent = 'promise rejected'
        }),
        onCancel: () => {},
      })
      state.textContent = 'promise confirm open'
    })
    const deleteConfirm = actionButton('Delete', () => {
      window.antdwcModal.confirm({
        title: 'Are you sure delete this task?',
        icon: icon(),
        content: 'Some descriptions',
        okText: 'Yes',
        okType: 'danger',
        cancelText: 'No',
        onOk: () => {
          state.textContent = 'delete ok'
        },
        onCancel: () => {
          state.textContent = 'delete cancel'
        },
      })
      state.textContent = 'delete confirm open'
    }, 'dashed')
    const propsConfirm = actionButton('With extra props', () => {
      window.antdwcModal.confirm({
        title: 'Are you sure delete this task?',
        icon: icon(),
        content: 'Some descriptions',
        okText: 'Yes',
        okType: 'danger',
        okButtonProps: {disabled: true},
        cancelText: 'No',
        onOk: () => {
          state.textContent = 'props ok'
        },
        onCancel: () => {
          state.textContent = 'props cancel'
        },
      })
      state.textContent = 'disabled ok button'
    }, 'dashed')
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(confirm, promiseConfirm, deleteConfirm, propsConfirm)
    })
    return demoShell(actions, state)
  },
}
