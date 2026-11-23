import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `return create('antdwc-result', element => {
  element.status = '403'
  element.title = '403'
  element.subTitle = 'Sorry, you are not authorized to access this page.'
  element.append(slot('extra', create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Back Home')
  })))
})`

function render(): HTMLElement {
  return create('antdwc-result', (element) => {
    element.status = '403'
    element.title = '403'
    element.subTitle = 'Sorry, you are not authorized to access this page.'
    element.append(
      slot(
        'extra',
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.append('Back Home')
        }),
      ),
    )
  })
}

export const unauthorizedResultDemo: DemoDefinition = {
  component: 'result',
  slug: '403',
  title: '403',
  description: '`status=403` 的内置禁止访问图标，配 Back Home 主按钮。',
  code,
  render,
}
