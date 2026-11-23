import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {triggerButton} from './shared'
import './popconfirm-demo.css'

const code = `const popconfirm = create('antdwc-popconfirm', element => {
  element.open = true
  element.title = 'Thanks for using antd. Have a nice day !'
  element.append(create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Scroll The Window')
  }))
})

return create('div', element => {
  element.className = 'popconfirm-shift-stage'
  element.append(popconfirm)
})`

function render(): HTMLElement {
  const popconfirm = create('antdwc-popconfirm', (element) => {
    element.open = true
    element.title = 'Thanks for using antd. Have a nice day !'
    element.append(triggerButton('Scroll The Window'))
  })
  return create('div', (element) => {
    element.className = 'popconfirm-shift-stage'
    element.append(popconfirm)
  })
}

export const shiftPopconfirmDemo: DemoDefinition = {
  component: 'popconfirm',
  slug: 'shift',
  title: '贴边偏移',
  description: '上游靠滚动整页把触发点推到右下角；这里用一个贴右边界的舞台复现同样的自动偏移，并直接 `open=true` 展示。',
  code,
  render,
}
