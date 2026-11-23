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
      group.buttonStyle = 'solid'
      group.value = 'a'
    }),
    create('antdwc-radio-group', group => {
      group.options = optionsWithDisabled
      group.optionType = 'button'
      group.buttonStyle = 'solid'
      group.value = 'a'
    }),
  )
})`

/** Solid buttons share the same sizing as the outlined variant; only the fill changes. */
export const radioButtonSolidDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiobutton-solid',
  title: '实心按钮',
  description: 'buttonStyle=solid 给按钮组实色底，第二组演示单项禁用。',
  code,
  render: () => create('div', (element) => {
    element.className = 'radio-stack'
    element.append(
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.optionType = 'button'
        group.buttonStyle = 'solid'
        group.value = 'a'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = optionsWithDisabled
        group.optionType = 'button'
        group.buttonStyle = 'solid'
        group.value = 'a'
      }),
    )
  }),
}
