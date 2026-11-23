import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './flex-demo.css'

const code = `const copy = create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-end'
  element.justify = 'space-between'
  element.className = 'flex-demo-copy'
  element.append(
    create('antdwc-typography-title', title => {
      title.level = 3
      title.append('“antd is an enterprise-class UI design language and Vue UI library.”')
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.href = 'https://antdv.com'
      button.target = '_blank'
      button.append('Get Start')
    }),
  )
})

return create('antdwc-card', card => {
  card.className = 'flex-demo-card'
  card.styles = { body: { padding: 0, overflow: 'hidden' } }
  card.append(create('antdwc-flex', element => {
    element.justify = 'space-between'
    element.append(
      create('img', image => {
        image.className = 'flex-demo-avatar'
        image.alt = 'avatar'
        image.src = 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png'
      }),
      copy,
    )
  }))
})`

/** Nested Flex inside a Card; only the image and outer width use page CSS. */
export const combinationFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'combination',
  title: '组合使用',
  description: 'Card 内嵌两层 Flex：外层横向 space-between，右列纵向 align=flex-end。',
  code,
  render: () => {
    const copy = create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-end'
      element.justify = 'space-between'
      element.className = 'flex-demo-copy'
      element.append(
        create('antdwc-typography-title', (title) => {
          title.level = 3
          title.append('“antd is an enterprise-class UI design language and Vue UI library.”')
        }),
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.href = 'https://antdv.com'
          button.target = '_blank'
          button.append('Get Start')
        }),
      )
    })
    return create('antdwc-card', (card) => {
      card.className = 'flex-demo-card'
      card.styles = { body: { padding: 0, overflow: 'hidden' } }
      card.append(
        create('antdwc-flex', (element) => {
          element.justify = 'space-between'
          element.append(
            create('img', (image) => {
              image.className = 'flex-demo-avatar'
              image.alt = 'avatar'
              image.src = 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png'
            }),
            copy,
          )
        }),
      )
    })
  },
}
