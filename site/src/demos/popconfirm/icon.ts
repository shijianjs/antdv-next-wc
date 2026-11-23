import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const icon = create('span', element => {
  element.className = 'popconfirm-icon'
  element.append('?')
})

const popconfirm = create('antdwc-popconfirm', element => {
  element.append(
    slot('icon', icon),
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
  const icon = create('span', (element) => {
    element.className = 'popconfirm-icon'
    element.append('?')
  })
  return create('antdwc-popconfirm', (element) => {
    element.append(
      slot('icon', icon),
      slot('title', 'Delete the task'),
      slot('description', 'Are you sure to delete this task?'),
      triggerButton('Delete', true),
    )
  })
}

export const iconPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'icon',
  title: '自定义 icon',
  description: '`icon` 是命名插槽；图标包未包装，用红色问号字符占位，尺寸与颜色由页面 class 控制。',
  code,
  render,
}
