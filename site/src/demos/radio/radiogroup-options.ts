import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const plainOptions = ['Apple', 'Pear', 'Orange']
const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', title: 'Orange' },
]
const optionsWithDisabled = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', disabled: true },
]

const code = `const plainOptions = ['Apple', 'Pear', 'Orange']
const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', title: 'Orange' },
]
const optionsWithDisabled = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', disabled: true },
]

return create('div', element => {
  element.className = 'radio-stack'
  element.append(
    create('antdwc-radio-group', group => {
      group.options = plainOptions
      group.value = 'Apple'
    }),
    create('antdwc-radio-group', group => {
      group.options = optionsWithDisabled
      group.value = 'Apple'
    }),
    create('antdwc-radio-group', group => {
      group.options = options
      group.value = 'Apple'
      group.optionType = 'button'
    }),
    create('antdwc-radio-group', group => {
      group.options = optionsWithDisabled
      group.value = 'Apple'
      group.optionType = 'button'
      group.buttonStyle = 'solid'
    }),
  )
})`

/** String options, per-option disabled, button type, and solid button style in four rows. */
export const radioGroupOptionsDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiogroup-options',
  title: '配置选项',
  description: 'options 支持字符串数组与带 disabled 的对象，optionType 切换按钮形态。',
  code,
  render: () => create('div', (element) => {
    element.className = 'radio-stack'
    element.append(
      create('antdwc-radio-group', (group) => {
        group.options = plainOptions
        group.value = 'Apple'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = optionsWithDisabled
        group.value = 'Apple'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.value = 'Apple'
        group.optionType = 'button'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = optionsWithDisabled
        group.value = 'Apple'
        group.optionType = 'button'
        group.buttonStyle = 'solid'
      }),
    )
  }),
}
