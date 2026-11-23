import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `return create('antdwc-result', element => {
  element.status = 'warning'
  element.title = 'There are some problems with your operation.'
  element.append(slot('extra', create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Go Console')
  })))
})`

function render(): HTMLElement {
  return create('antdwc-result', (element) => {
    element.status = 'warning'
    element.title = 'There are some problems with your operation.'
    element.append(
      slot(
        'extra',
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.append('Go Console')
        }),
      ),
    )
  })
}

export const warningResultDemo: DemoDefinition = {
  component: 'result',
  slug: 'warning',
  title: '警告',
  description: '`status=warning`，标题描述问题，extra 给一个主按钮。',
  code,
  render,
}
