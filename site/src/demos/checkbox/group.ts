import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const plainOptions = ['Apple', 'Pear', 'Orange']
const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange' },
]

const code = `const plainOptions = ['Apple', 'Pear', 'Orange']
const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange' },
]

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-checkbox-group', group => {
      group.options = plainOptions
      group.defaultValue = ['Apple']
    }),
    create('antdwc-checkbox-group', group => {
      group.options = options
      group.defaultValue = ['Pear']
    }),
    create('antdwc-checkbox-group', group => {
      group.disabled = true
      group.options = options
      group.defaultValue = ['Apple']
    }),
  )
})`

/** `options` keeps the group declarative; disabled applies to every child. */
export const groupCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'group',
  title: '复选框组',
  description: '字符串 options、对象 options、整组 disabled 三种形态。',
  code,
  render: () => {
    const stack = create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
    })
    stack.append(
      create('antdwc-checkbox-group', (group) => {
        group.options = plainOptions
        group.defaultValue = ['Apple']
      }),
      create('antdwc-checkbox-group', (group) => {
        group.options = options
        group.defaultValue = ['Pear']
      }),
      create('antdwc-checkbox-group', (group) => {
        group.disabled = true
        group.options = options
        group.defaultValue = ['Apple']
      }),
    )
    return stack
  },
}
