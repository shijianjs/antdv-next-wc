import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { label: 'Hangzhou', value: 'a' },
  { label: 'Shanghai', value: 'b' },
  { label: 'Beijing', value: 'c' },
  { label: 'Chengdu', value: 'd' },
]

const optionsWithDisabled = [
  { label: 'Hangzhou', value: 'a' },
  { label: 'Shanghai', value: 'b', disabled: true },
  { label: 'Beijing', value: 'c' },
  { label: 'Chengdu', value: 'd' },
]

const code = `const options = [
  { label: 'Hangzhou', value: 'a' },
  { label: 'Shanghai', value: 'b' },
  { label: 'Beijing', value: 'c' },
  { label: 'Chengdu', value: 'd' },
]
const optionsWithDisabled = [
  { label: 'Hangzhou', value: 'a' },
  { label: 'Shanghai', value: 'b', disabled: true },
  { label: 'Beijing', value: 'c' },
  { label: 'Chengdu', value: 'd' },
]

return create('div', element => {
  element.className = 'radio-stack'
  element.append(
    create('antdwc-radio-group', group => {
      group.options = options
      group.optionType = 'button'
      group.value = 'a'
    }),
    create('antdwc-radio-group', group => {
      group.options = optionsWithDisabled
      group.optionType = 'button'
      group.value = 'a'
    }),
    create('antdwc-radio-group', group => {
      group.options = options
      group.optionType = 'button'
      group.value = 'a'
      group.disabled = true
    }),
  )
})`

/** Buttons come from `optionType`, which avoids separate child elements and keeps state in the group. */
export const radioButtonDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiobutton',
  title: '按钮样式',
  description: 'optionType=button 生成按钮组；第二组单项禁用，第三组整组禁用。',
  code,
  render: () => create('div', (element) => {
    element.className = 'radio-stack'
    element.append(
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.optionType = 'button'
        group.value = 'a'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = optionsWithDisabled
        group.optionType = 'button'
        group.value = 'a'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.optionType = 'button'
        group.value = 'a'
        group.disabled = true
      }),
    )
  }),
}
