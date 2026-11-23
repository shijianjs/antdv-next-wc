import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.gap = 'small'
  element.wrap = true
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.append('Primary Button')
    }),
    create('antdwc-button', button => button.append('Default Button')),
    create('antdwc-button', button => {
      button.type = 'dashed'
      button.append('Dashed Button')
    }),
    create('antdwc-button', button => {
      button.type = 'text'
      button.append('Text Button')
    }),
    create('antdwc-button', button => {
      button.type = 'link'
      button.append('Link Button')
    }),
  )
})`

/** The first upstream demo: five semantic button types in one row. */
export const basicDemo: DemoDefinition = {
  component: 'button',
  slug: 'basic',
  title: '语法糖',
  description: 'type 直接映射到 antd 的五种按钮语义；整个 demo 不需要 Vue 运行时。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(
        create('antdwc-button', (element) => {
          element.type = 'primary'
          element.append('Primary Button')
        }),
      )
      element.append(
        create('antdwc-button', (element) => {
          element.append('Default Button')
        }),
      )
      element.append(
        create('antdwc-button', (element) => {
          element.type = 'dashed'
          element.append('Dashed Button')
        }),
      )
      element.append(
        create('antdwc-button', (element) => {
          element.type = 'text'
          element.append('Text Button')
        }),
      )
      element.append(
        create('antdwc-button', (element) => {
          element.type = 'link'
          element.append('Link Button')
        }),
      )
    }),
}
