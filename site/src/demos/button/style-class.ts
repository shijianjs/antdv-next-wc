import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.gap = 'small'
  element.wrap = true
  element.append(
    create('antdwc-button', button => {
      button.append('Object')
      button.styles = {
        root: { boxShadow: '0 1px 2px rgba(0,0,0,0.08)', borderColor: '#d9d9d9' },
        content: { letterSpacing: '0.04em' },
      }
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.append('Function')
      button.styles = info => info.props.type === 'primary'
        ? {
          root: { backgroundColor: '#171717' },
          content: { color: '#fff' },
        }
        : {}
    }),
  )
})`

/** Button semantic styles: object form and a function that reads current props. */
export const styleClassButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: 'Button 的 styles 覆盖 root / content，函数形态按 type 判断。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(
        create('antdwc-button', (button) => {
          button.append('Object')
          button.styles = {
            root: { boxShadow: '0 1px 2px rgba(0,0,0,0.08)', borderColor: '#d9d9d9' },
            content: { letterSpacing: '0.04em' },
          }
        }),
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.append('Function')
          button.styles = (info) =>
            info.props.type === 'primary'
              ? {
                  root: { backgroundColor: '#171717' },
                  content: { color: '#fff' },
                }
              : {}
        }),
      )
    }),
}
