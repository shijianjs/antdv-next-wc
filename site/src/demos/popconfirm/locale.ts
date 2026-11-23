import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const popconfirm = create('antdwc-popconfirm', element => {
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

return popconfirm`

function render(): HTMLElement {
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.okText = 'Yes'
    element.cancelText = 'No'
    element.append(
      slot('title', 'Delete the task'),
      slot('description', 'Are you sure to delete this task?'),
      triggerButton('Delete', true),
    )
  })
  return popconfirm
}

export const localePopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'locale',
  title: '自定义按钮文字',
  description: '`okText` / `cancelText` 改成 Yes / No，其余仍是默认确认内容。',
  code,
  render,
}
