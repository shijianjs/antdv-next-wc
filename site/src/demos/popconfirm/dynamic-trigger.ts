import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {setStatus, statusLine, triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const status = create('div', element => {
  element.className = 'popconfirm-status'
  element.append('Ready')
})

const condition = create('antdwc-switch', element => {
  element.checked = true
})

const popconfirm = create('antdwc-popconfirm', element => {
  element.open = false
  element.okText = 'Yes'
  element.cancelText = 'No'
  element.append(
    slot('title', 'Delete the task'),
    slot('description', 'Are you sure to delete this task?'),
    create('antdwc-button', button => {
      button.danger = true
      button.append('Delete a task')
    }),
  )
})

popconfirm.addEventListener('antdwc-openChange', event => {
  if (!event.detail) {
    popconfirm.open = false
    return
  }
  if (condition.checked) {
    status.textContent = 'Next step.'
  } else {
    popconfirm.open = true
  }
})

return create('div', element => {
  element.append(
    popconfirm,
    create('br'),
    create('br'),
    'Whether directly execute: ',
    condition,
    status,
  )
})`

function render(): HTMLElement {
  const status = statusLine()
  const condition = create('antdwc-switch', (element) => {
    element.checked = true
  })
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.open = false
    element.okText = 'Yes'
    element.cancelText = 'No'
    element.append(
      slot('title', 'Delete the task'),
      slot('description', 'Are you sure to delete this task?'),
      triggerButton('Delete a task', true),
    )
  })
  popconfirm.addEventListener('antdwc-openChange', (event) => {
    if (!(event as CustomEvent).detail) {
      popconfirm.open = false
      return
    }
    if (condition.checked) {
      setStatus(status, 'Next step.')
    } else {
      popconfirm.open = true
    }
  })
  return create('div', (element) => {
    element.append(popconfirm, create('br'), create('br'), 'Whether directly execute: ', condition, status)
  })
}

export const dynamicTriggerPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'dynamic-trigger',
  title: '动态触发',
  description: '`open` 受控；打开时读 Switch 的 `checked`，为真就直接执行下一步、不弹层。Switch 用 `antdwc-update-checked`。',
  code,
  render,
}
