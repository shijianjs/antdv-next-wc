import { create, slot } from '../../dom'
import { switchStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './switch-demo.css'

const code = `const check = () => create('span', element => {
  element.className = 'switch-demo-glyph'
  element.append('✓')
})

const cross = () => create('span', element => {
  element.className = 'switch-demo-glyph'
  element.append('✕')
})

const face = (icon, text) => create('antdwc-flex', element => {
  element.gap = 'small'
  element.align = 'center'
  element.className = 'switch-demo-face'
  element.append(create('span', emoji => emoji.append(icon)), text)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-switch', toggle => {
      toggle.checkedChildren = 'On'
      toggle.unCheckedChildren = 'Off'
      toggle.defaultChecked = true
    }),
    create('antdwc-switch', toggle => {
      toggle.checkedChildren = 1
      toggle.unCheckedChildren = 0
      toggle.defaultChecked = true
    }),
    create('antdwc-switch', toggle => {
      toggle.defaultChecked = true
      toggle.append(
        slot('checkedChildren', check()),
        slot('unCheckedChildren', cross()),
      )
    }),
    create('antdwc-switch', toggle => {
      toggle.defaultChecked = true
      toggle.append(
        slot('checkedChildren', face('🙂', 'Happy')),
        slot('unCheckedChildren', face('🙁', 'Sad')),
      )
    }),
  )
})`

/** Text props cover On/Off and numbers; glyph or flex nodes go through the two slots. */
export const textSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'text',
  title: '文字和图标',
  description: '前两条用属性，后两条用 checkedChildren / unCheckedChildren 插槽。',
  code,
  render: () => {
    const check = () => create('span', (element) => {
      element.className = 'switch-demo-glyph'
      element.append('✓')
    })
    const cross = () => create('span', (element) => {
      element.className = 'switch-demo-glyph'
      element.append('✕')
    })
    const face = (icon: string, text: string) =>
      create('antdwc-flex', (element) => {
        element.gap = 'small'
        element.align = 'center'
        element.className = 'switch-demo-face'
        element.append(create('span', (emoji) => emoji.append(icon)), text)
      })
    const stack = switchStack()
    stack.append(
      create('antdwc-switch', (toggle) => {
        toggle.checkedChildren = 'On'
        toggle.unCheckedChildren = 'Off'
        toggle.defaultChecked = true
      }),
      create('antdwc-switch', (toggle) => {
        toggle.checkedChildren = 1
        toggle.unCheckedChildren = 0
        toggle.defaultChecked = true
      }),
      create('antdwc-switch', (toggle) => {
        toggle.defaultChecked = true
        toggle.append(slot('checkedChildren', check()), slot('unCheckedChildren', cross()))
      }),
      create('antdwc-switch', (toggle) => {
        toggle.defaultChecked = true
        toggle.append(
          slot('checkedChildren', face('🙂', 'Happy')),
          slot('unCheckedChildren', face('🙁', 'Sad')),
        )
      }),
    )
    return stack
  },
}
