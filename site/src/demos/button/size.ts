import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const sizes = ['large', 'middle', 'small'] as const

const code = `const buttons = [
  ['primary', 'Primary'],
  ['default', 'Default'],
  ['dashed', 'Dashed'],
  ['link', 'Link'],
].map(([type, label]) =>
  create('antdwc-button', button => {
    button.type = type
    button.size = 'large'
    button.append(label)
  }),
)

const group = create('antdwc-radio-group', element => {
  element.value = 'large'
  element.options = [
    { value: 'large', label: 'Large' },
    { value: 'middle', label: 'Default' },
    { value: 'small', label: 'Small' },
  ]
})

group.addEventListener('antdwc-change', event => {
  for (const button of buttons) button.size = event.detail.target.value
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(group)
  element.append(
    create('antdwc-flex', row => {
      row.gap = 'small'
      row.wrap = true
      row.append(...buttons)
    }),
  )
})`

/** Radio group drives three buttons; this is the event/property path, not v-model. */
export const sizeDemo: DemoDefinition = {
  component: 'button',
  slug: 'size',
  title: '按钮尺寸',
  description: 'antdwc-radio-group 的 antdwc-change（detail.target.value）驱动按钮 size attribute。',
  code,
  render: () => {
    const buttons = [
      create('antdwc-button', (element) => {
        element.type = 'primary'
        element.size = 'large'
        element.append('Primary')
      }),
      create('antdwc-button', (element) => {
        element.size = 'large'
        element.append('Default')
      }),
      create('antdwc-button', (element) => {
        element.type = 'dashed'
        element.size = 'large'
        element.append('Dashed')
      }),
      create('antdwc-button', (element) => {
        element.type = 'link'
        element.size = 'large'
        element.append('Link')
      }),
    ]
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'large'
      element.options = sizes.map((size) => ({
        value: size,
        label: size === 'middle' ? 'Default' : size,
      }))
    })
    group.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {target?: {value?: string}} | undefined
      const size = detail?.target?.value
      if (size === 'large' || size === 'middle' || size === 'small') {
        for (const button of buttons) button.size = size
      }
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(group)
      element.append(
        create('antdwc-divider', (element) => {
          element.titlePlacement = 'start'
          element.plain = true
          element.append('Preview')
        }),
      )
      element.append(
        create('antdwc-flex', (element) => {
          element.gap = 'small'
          element.wrap = true
          element.append(...buttons)
        }),
      )
    })
  },
}
