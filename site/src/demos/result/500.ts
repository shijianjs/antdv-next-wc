import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `return create('antdwc-result', element => {
  element.status = '500'
  element.title = '500'
  element.subTitle = 'Sorry, something went wrong.'
  element.append(slot('extra', create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Back Home')
  })))
})`

function render(): HTMLElement {
  return create('antdwc-result', (element) => {
    element.status = '500'
    element.title = '500'
    element.subTitle = 'Sorry, something went wrong.'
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

export const serverErrorResultDemo: DemoDefinition = {
  component: 'result',
  slug: '500',
  title: '500',
  description: '`status=500` 的服务器错误插画，配 Back Home 主按钮。',
  code,
  render,
}
