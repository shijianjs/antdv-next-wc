import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-checkbox', box => {
      box.checked = false
      box.disabled = true
      box.append('Checkbox')
    }),
    create('antdwc-checkbox', box => {
      box.checked = false
      box.disabled = true
      box.indeterminate = true
      box.append('Indeterminate')
    }),
    create('antdwc-checkbox', box => {
      box.checked = true
      box.disabled = true
      box.append('Checked disabled')
    }),
  )
})`

/** Disabled states: unchecked, indeterminate, checked. */
export const disabledCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'disabled',
  title: '禁用',
  description: '三种禁用状态并排，中间一条用 indeterminate。',
  code,
  render: () => {
    const stack = create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
    })
    stack.append(
      create('antdwc-checkbox', (box) => {
        box.checked = false
        box.disabled = true
        box.append('Checkbox')
      }),
      create('antdwc-checkbox', (box) => {
        box.checked = false
        box.disabled = true
        box.indeterminate = true
        box.append('Indeterminate')
      }),
      create('antdwc-checkbox', (box) => {
        box.checked = true
        box.disabled = true
        box.append('Checked disabled')
      }),
    )
    return stack
  },
}
