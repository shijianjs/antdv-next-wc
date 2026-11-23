import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `const element = create('antdwc-result', node => {
  node.title = 'Your operation has been executed'
  node.append(slot('extra', create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Go Console')
  })))
})

return element`

function render(): HTMLElement {
  return create('antdwc-result', (element) => {
    element.title = 'Your operation has been executed'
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

export const infoResultDemo: DemoDefinition = {
  component: 'result',
  slug: 'info',
  title: '信息',
  description: '省略 `status` 时是默认 info 图标，只有标题与 extra 按钮。',
  code,
  render,
}
