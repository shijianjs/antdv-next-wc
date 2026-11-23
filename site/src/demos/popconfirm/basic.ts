import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {setStatus, statusLine, triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const status = create('div', element => {
  element.className = 'popconfirm-status'
  element.append('Ready')
})

const popconfirm = create('antdwc-popconfirm', element => {
  element.okText = 'Yes'
  element.cancelText = 'No'
  element.append(
    slot('title', 'Delete the task'),
    slot('description', 'Are you sure to delete this task?'),
    create('antdwc-button', button => {
      button.danger = true
      button.append('Delete')
    }),
  )
})

popconfirm.addEventListener('antdwc-confirm', () => { status.textContent = 'Confirm clicked' })
popconfirm.addEventListener('antdwc-cancel', () => { status.textContent = 'Cancel clicked' })

return create('div', element => {
  element.append(popconfirm, status)
})`

function render(): HTMLElement {
  const status = statusLine()
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.okText = 'Yes'
    element.cancelText = 'No'
    element.append(
      slot('title', 'Delete the task'),
      slot('description', 'Are you sure to delete this task?'),
      triggerButton('Delete', true),
    )
  })
  popconfirm.addEventListener('antdwc-confirm', () => setStatus(status, 'Confirm clicked'))
  popconfirm.addEventListener('antdwc-cancel', () => setStatus(status, 'Cancel clicked'))
  return create('div', (element) => {
    element.append(popconfirm, status)
  })
}

export const basicPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'basic',
  title: '基本',
  description: '`title` / `description` 走命名插槽，`okText` / `cancelText` 是 prop；确认与取消都在页面状态行里回显，不依赖 message 服务。',
  code,
  render,
}
