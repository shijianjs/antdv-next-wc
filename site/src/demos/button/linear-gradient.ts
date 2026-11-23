import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const gradient = create('antdwc-button', button => {
  button.type = 'primary'
  button.size = 'large'
  button.append(
    slot('icon', create('span', element => {
      element.className = 'button-demo-icon button-demo-icon-star'
    })),
    'Gradient Button',
  )
  button.styles = {
    root: {
      background: 'linear-gradient(135deg, #6253e1, #04befe)',
      borderColor: 'transparent',
      boxShadow: '0 6px 16px rgba(98, 83, 225, 0.35)',
    },
    content: { color: '#fff' },
  }
})

return create('antdwc-flex', element => {
  element.gap = 'small'
  element.wrap = true
  element.append(
    gradient,
    create('antdwc-button', button => {
      button.size = 'large'
      button.append('Button')
    }),
  )
})`

/** ConfigProvider has no WC shell; the same gradient is applied through `styles`. */
export const linearGradientButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'linear-gradient',
  title: '渐变按钮',
  description: '用 Button 的语义 styles 写渐变背景，不引入 ConfigProvider。',
  code,
  render: () => {
    const gradient = create('antdwc-button', (button) => {
      button.type = 'primary'
      button.size = 'large'
      button.append(
        slot(
          'icon',
          create('span', (element) => {
            element.className = 'button-demo-icon button-demo-icon-star'
          }),
        ),
        'Gradient Button',
      )
      button.styles = {
        root: {
          background: 'linear-gradient(135deg, #6253e1, #04befe)',
          borderColor: 'transparent',
          boxShadow: '0 6px 16px rgba(98, 83, 225, 0.35)',
        },
        content: { color: '#fff' },
      }
    })
    return create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.wrap = true
      element.append(
        gradient,
        create('antdwc-button', (button) => {
          button.size = 'large'
          button.append('Button')
        }),
      )
    })
  },
}
