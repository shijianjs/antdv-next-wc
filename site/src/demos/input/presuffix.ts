import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const glyph = text =>
  create('span', element => {
    element.className = 'input-demo-glyph'
    element.append(text)
  })

const textSlot = (name, text) => slot(name, glyph(text))

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-input', input => {
      input.placeholder = 'Enter your username'
      input.className = 'input-demo-control'
      input.append(
        textSlot('prefix', '@'),
        textSlot('suffix', 'i'),
      )
    }),
    create('antdwc-input', input => {
      input.className = 'input-demo-control'
      input.append(textSlot('prefix', '￥'), textSlot('suffix', 'RMB'))
    }),
    create('antdwc-input', input => {
      input.disabled = true
      input.className = 'input-demo-control'
      input.append(textSlot('prefix', '￥'), textSlot('suffix', 'RMB'))
    }),
    create('antdwc-input-password', input => {
      input.placeholder = 'input password support suffix'
      input.className = 'input-demo-control'
      input.append(textSlot('suffix', 'L'))
    }),
  )
})`

/** Prefix and suffix are light-DOM slots; text glyphs replace the icon package. */
export const presuffixInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'presuffix',
  title: '前缀和后缀',
  description: 'prefix / suffix 走插槽，禁用态和 Password 子组件同样保留槽位。',
  code,
  render: () => {
    const glyph = (text: string) =>
      create('span', (element) => {
        element.className = 'input-demo-glyph'
        element.append(text)
      })
    const textSlot = (name: string, text: string) => slot(name, glyph(text))

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-input', (input) => {
          input.placeholder = 'Enter your username'
          input.className = 'input-demo-control'
          input.append(textSlot('prefix', '@'), textSlot('suffix', 'i'))
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.className = 'input-demo-control'
          input.append(textSlot('prefix', '￥'), textSlot('suffix', 'RMB'))
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.disabled = true
          input.className = 'input-demo-control'
          input.append(textSlot('prefix', '￥'), textSlot('suffix', 'RMB'))
        }),
      )
      element.append(
        create('antdwc-input-password', (input) => {
          input.placeholder = 'input password support suffix'
          input.className = 'input-demo-control'
          input.append(textSlot('suffix', 'L'))
        }),
      )
    })
  },
}
