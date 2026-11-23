import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import './result-demo.css'

const code = `const button = (text, type) => create('antdwc-button', element => {
  if (type) element.type = type
  element.append(text)
})

const body = create('div', element => {
  element.className = 'result-error-body'
  element.append(
    create('span', icon => {
      icon.className = 'result-error-icon'
      icon.append('✕')
    }),
    ' Your account is not yet eligible to apply. ',
    create('a', link => {
      link.className = 'result-error-link'
      link.append('Apply Unlock >')
    }),
  )
})

return create('antdwc-result', element => {
  element.status = 'error'
  element.title = 'Submission Failed'
  element.subTitle = 'Please check and modify the following information before resubmitting.'
  element.append(
    slot('extra', button('Go Console', 'primary'), button('Buy Again')),
    body,
  )
})`

function render(): HTMLElement {
  const button = (text: string, type?: 'primary'): HTMLElement =>
    create('antdwc-button', (element) => {
      if (type) element.type = type
      element.append(text)
    })

  const body = create('div', (element) => {
    element.className = 'result-error-body'
    element.append(
      create('span', (icon) => {
        icon.className = 'result-error-icon'
        icon.append('✕')
      }),
      ' Your account is not yet eligible to apply. ',
      create('a', (link) => {
        link.className = 'result-error-link'
        link.append('Apply Unlock >')
      }),
    )
  })

  return create('antdwc-result', (element) => {
    element.status = 'error'
    element.title = 'Submission Failed'
    element.subTitle = 'Please check and modify the following information before resubmitting.'
    element.append(slot('extra', button('Go Console', 'primary'), button('Buy Again')), body)
  })
}

export const errorResultDemo: DemoDefinition = {
  component: 'result',
  slug: 'error',
  title: '错误',
  description: '`status=error` + 两个 extra 按钮 + 默认插槽里的错误说明；链接用 class 样式，不接入路由。',
  code,
  render,
}
