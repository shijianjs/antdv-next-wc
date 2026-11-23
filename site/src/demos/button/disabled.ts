import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const groups = [
  { type: 'primary', label: 'Primary' },
  { type: 'default', label: 'Default' },
  { type: 'dashed', label: 'Dashed' },
  { type: 'text', label: 'Text' },
  { type: 'link', label: 'Link' },
  { type: 'primary', label: 'Danger', danger: true },
] as const

function disabledRow(
  type: 'primary' | 'default' | 'dashed' | 'text' | 'link',
  label: string,
  danger = false,
): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'small'
    element.wrap = true
    element.append(
      create('antdwc-button', (element) => {
        element.type = type
        element.danger = danger
        element.append(label)
      }),
    )
    element.append(
      create('antdwc-button', (element) => {
        element.type = type
        element.danger = danger
        element.disabled = true
        element.append(`${label} (disabled)`)
      }),
    )
  })
}

const code = `const groups = [
  { type: 'primary', label: 'Primary' },
  { type: 'default', label: 'Default' },
  { type: 'dashed', label: 'Dashed' },
  { type: 'text', label: 'Text' },
  { type: 'link', label: 'Link' },
  { type: 'primary', label: 'Danger', danger: true },
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  for (const group of groups) {
    element.append(
      create('antdwc-flex', row => {
        row.gap = 'small'
        for (const disabled of [false, true]) {
          row.append(
            create('antdwc-button', button => {
              button.type = group.type
              button.danger = Boolean(group.danger)
              button.disabled = disabled
              button.append(disabled ? group.label + ' (disabled)' : group.label)
            }),
          )
        }
      }),
    )
  }
})`

/** Disabled is one boolean attribute; styling comes from the wrapped component. */
export const disabledDemo: DemoDefinition = {
  component: 'button',
  slug: 'disabled',
  title: '不可用状态',
  description: 'disabled 是布尔 attribute，包装层不额外补任何样式。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        ...groups.map((group) =>
          disabledRow(group.type, group.label, 'danger' in group ? group.danger : false),
        ),
      )
    }),
}
