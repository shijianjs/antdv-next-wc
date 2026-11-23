import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './flex-demo.css'

const code = `return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.className = 'flex-demo-wide'
  for (let index = 0; index < 24; index += 1) {
    element.append(
      create('antdwc-button', button => {
        button.type = 'primary'
        button.append('Button ' + (index + 1))
      }),
    )
  }
})`

/** A long row proves wrap works without any CSS from the page. */
export const wrapFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'wrap',
  title: '自动换行',
  description: '24 个按钮由 flex 自己换行；页面不写 display/ gap 规则。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'small'
      element.className = 'flex-demo-wide'
      element.append(
        ...Array.from({ length: 24 }, (_, index) =>
          create('antdwc-button', (element) => {
            element.type = 'primary'
            element.append(`Button ${index + 1}`)
          }),
        ),
      )
    }),
}
