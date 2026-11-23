import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const glyph = () => create('span', element => {
  element.className = 'button-demo-icon button-demo-icon-search'
})
const icon = () => slot('icon', glyph())

const circle = (type, label) => create('antdwc-button', button => {
  button.type = type
  button.shape = 'circle'
  if (label) button.append(label)
  else button.append(icon())
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(
        create('antdwc-button', button => {
          button.type = 'primary'
          button.shape = 'circle'
          button.append(icon())
        }),
        circle('primary', 'A'),
        create('antdwc-button', button => {
          button.type = 'primary'
          button.append(icon(), 'Search')
        }),
        create('antdwc-button', button => {
          button.shape = 'circle'
          button.append(icon())
        }),
        create('antdwc-button', button => {
          button.append(icon(), 'Search')
        }),
      )
    }),
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(
        circle(undefined),
        create('antdwc-button', button => button.append(icon(), 'Search')),
        circle('dashed'),
        create('antdwc-button', button => {
          button.type = 'dashed'
          button.append(icon(), 'Search')
        }),
        create('antdwc-button', button => {
          button.href = 'https://www.google.com'
          button.target = '_blank'
          button.append(icon())
        }),
      )
    }),
  )
})`

/** Icons are light-DOM `icon` slots; the page CSS draws the magnifier. */
export const iconButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'icon',
  title: '按钮图标',
  description: 'icon 插槽与文字、shape="circle"、href 组合；图标本身用 CSS 绘制，不依赖图标包。',
  code,
  render: () => {
    const glyph = () =>
      create('span', (element) => {
        element.className = 'button-demo-icon button-demo-icon-search'
      })
    const icon = () => slot('icon', glyph())
    const circle = (type?: 'primary' | 'dashed', label?: string) =>
      create('antdwc-button', (button) => {
        if (type) button.type = type
        button.shape = 'circle'
        if (label) button.append(label)
        else button.append(icon())
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(
            create('antdwc-button', (button) => {
              button.type = 'primary'
              button.shape = 'circle'
              button.append(icon())
            }),
            circle('primary', 'A'),
            create('antdwc-button', (button) => {
              button.type = 'primary'
              button.append(icon(), 'Search')
            }),
            create('antdwc-button', (button) => {
              button.shape = 'circle'
              button.append(icon())
            }),
            create('antdwc-button', (button) => {
              button.append(icon(), 'Search')
            }),
          )
        }),
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(
            circle(),
            create('antdwc-button', (button) => button.append(icon(), 'Search')),
            circle('dashed'),
            create('antdwc-button', (button) => {
              button.type = 'dashed'
              button.append(icon(), 'Search')
            }),
            create('antdwc-button', (button) => {
              button.href = 'https://www.google.com'
              button.target = '_blank'
              button.append(icon())
            }),
          )
        }),
      )
    })
  },
}
