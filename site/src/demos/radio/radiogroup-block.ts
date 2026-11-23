import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange' },
]

const code = `const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange' },
]

return create('div', element => {
  element.className = 'radio-stack'
  element.append(
    create('antdwc-radio-group', group => {
      group.options = options
      group.value = 'Apple'
      group.block = true
      group.className = 'radio-block'
    }),
    create('antdwc-radio-group', group => {
      group.options = options
      group.value = 'Apple'
      group.block = true
      group.optionType = 'button'
      group.buttonStyle = 'solid'
      group.className = 'radio-block'
    }),
    create('antdwc-radio-group', group => {
      group.options = options
      group.value = 'Apple'
      group.block = true
      group.optionType = 'button'
      group.className = 'radio-block'
    }),
  )
})`

/** `block` makes each group fill the column; the three variants stay vertically aligned. */
export const radioGroupBlockDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiogroup-block',
  title: '撑满父容器',
  description: 'block 组分别用普通、实心按钮、描边按钮三种形态。',
  code,
  render: () => create('div', (element) => {
    element.className = 'radio-stack'
    element.append(
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.value = 'Apple'
        group.block = true
        group.className = 'radio-block'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.value = 'Apple'
        group.block = true
        group.optionType = 'button'
        group.buttonStyle = 'solid'
        group.className = 'radio-block'
      }),
      create('antdwc-radio-group', (group) => {
        group.options = options
        group.value = 'Apple'
        group.block = true
        group.optionType = 'button'
        group.className = 'radio-block'
      }),
    )
  }),
}
