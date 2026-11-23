import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `const button = (text, type) => create('antdwc-button', element => {
  if (type) element.type = type
  element.append(text)
})

return create('antdwc-result', element => {
  element.status = 'success'
  element.title = 'Successfully Purchased Cloud Server ECS!'
  element.subTitle = 'Order number: 2017182818828182881 Cloud server configuration takes 1-5 minutes, please wait.'
  element.append(slot('extra', button('Go Console', 'primary'), button('Buy Again')))
})`

function render(): HTMLElement {
  const button = (text: string, type?: 'primary'): HTMLElement =>
    create('antdwc-button', (element) => {
      if (type) element.type = type
      element.append(text)
    })

  return create('antdwc-result', (element) => {
    element.status = 'success'
    element.title = 'Successfully Purchased Cloud Server ECS!'
    element.subTitle = 'Order number: 2017182818828182881 Cloud server configuration takes 1-5 minutes, please wait.'
    element.append(slot('extra', button('Go Console', 'primary'), button('Buy Again')))
  })
}

export const successResultDemo: DemoDefinition = {
  component: 'result',
  slug: 'success',
  title: '成功',
  description: '`status=success` 出成功图标；`title` / `subTitle` 是 prop，`extra` 是命名插槽，塞两个按钮。',
  code,
  render,
}
