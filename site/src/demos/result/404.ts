import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `return create('antdwc-result', element => {
  element.status = '404'
  element.title = '404'
  element.subTitle = 'Sorry, the page you visited does not exist.'
  element.append(slot('extra', create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Back Home')
  })))
})`

function render(): HTMLElement {
  return create('antdwc-result', (element) => {
    element.status = '404'
    element.title = '404'
    element.subTitle = 'Sorry, the page you visited does not exist.'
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

export const notFoundResultDemo: DemoDefinition = {
  component: 'result',
  slug: '404',
  title: '404',
  description: '`status=404` 的“页面不存在”插画，配 Back Home 主按钮。',
  code,
  render,
}
