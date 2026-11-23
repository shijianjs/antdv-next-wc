import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.className = 'button-demo-ghost-stage'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.ghost = true
      button.append('Primary')
    }),
    create('antdwc-button', button => {
      button.ghost = true
      button.append('Default')
    }),
    create('antdwc-button', button => {
      button.type = 'dashed'
      button.ghost = true
      button.append('Dashed')
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.danger = true
      button.ghost = true
      button.append('Danger')
    }),
  )
})`

/** Ghost flips content to light and background to transparent on a colored stage. */
export const ghostButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'ghost',
  title: '幽灵按钮',
  description: 'ghost 只改组件配色；彩色底由页面 CSS 提供。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'small'
      element.className = 'button-demo-ghost-stage'
      element.append(
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.ghost = true
          button.append('Primary')
        }),
        create('antdwc-button', (button) => {
          button.ghost = true
          button.append('Default')
        }),
        create('antdwc-button', (button) => {
          button.type = 'dashed'
          button.ghost = true
          button.append('Dashed')
        }),
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.danger = true
          button.ghost = true
          button.append('Danger')
        }),
      )
    }),
}
