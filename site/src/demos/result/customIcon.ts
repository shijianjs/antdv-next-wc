import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import './result-demo.css'

const code = `const icon = create('span', element => {
  element.className = 'result-custom-icon'
  element.append('🙂')
})

return create('antdwc-result', element => {
  element.title = 'Great, we have done all the operations!'
  element.append(
    slot('icon', icon),
    slot('extra', create('antdwc-button', button => {
      button.type = 'primary'
      button.append('Next')
    })),
  )
})`

function render(): HTMLElement {
  const icon = create('span', (element) => {
    element.className = 'result-custom-icon'
    element.append('🙂')
  })

  return create('antdwc-result', (element) => {
    element.title = 'Great, we have done all the operations!'
    element.append(
      slot('icon', icon),
      slot(
        'extra',
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.append('Next')
        }),
      ),
    )
  })
}

export const customIconResultDemo: DemoDefinition = {
  component: 'result',
  slug: 'customIcon',
  title: '自定义 icon',
  description: '`icon` 是命名插槽；图标包未包装，用 emoji 加页面 class 控制 64px 大小。',
  code,
  render,
}
