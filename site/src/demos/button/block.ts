import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const types = [['primary', 'Primary'], [undefined, 'Default'], ['dashed', 'Dashed']]
const controls = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'button-demo-block'
  for (const [type, label] of types) {
    element.append(create('antdwc-button', button => {
      if (type) button.type = type
      button.block = true
      button.append(label)
    }))
  }
  element.append(
    create('antdwc-button', button => {
      button.block = true
      button.disabled = true
      button.append('disabled')
    }),
    create('antdwc-button', button => {
      button.type = 'text'
      button.block = true
      button.append('text')
    }),
    create('antdwc-button', button => {
      button.type = 'link'
      button.block = true
      button.append('Link')
    }),
  )
})
return controls`

/** block makes every button fill the Flex column width. */
export const blockButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'block',
  title: 'Block 按钮',
  description: 'block 撑满父级宽度，父级只负责提供宽度。',
  code,
  render: () => {
    const types: Array<['primary' | 'dashed' | undefined, string]> = [
      ['primary', 'Primary'],
      [undefined, 'Default'],
      ['dashed', 'Dashed'],
    ]
    const controls = create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.className = 'button-demo-block'
      for (const [type, label] of types) {
        element.append(
          create('antdwc-button', (button) => {
            if (type) button.type = type
            button.block = true
            button.append(label)
          }),
        )
      }
      element.append(
        create('antdwc-button', (button) => {
          button.block = true
          button.disabled = true
          button.append('disabled')
        }),
        create('antdwc-button', (button) => {
          button.type = 'text'
          button.block = true
          button.append('text')
        }),
        create('antdwc-button', (button) => {
          button.type = 'link'
          button.block = true
          button.append('Link')
        }),
      )
    })
    return controls
  },
}
