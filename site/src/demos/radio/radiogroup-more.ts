import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', title: 'Orange' },
  { label: 'More...', value: 'More' },
]

const code = `const options = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', title: 'Orange' },
  { label: 'More...', value: 'More' },
]

const group = create('antdwc-radio-group', element => {
  element.options = options
  element.vertical = true
  element.value = 'Apple'
})

const extra = create('antdwc-input', element => {
  element.placeholder = 'Please input'
  element.hidden = true
  element.className = 'radio-more-input'
})

group.addEventListener('antdwc-change', event => {
  const value = event.detail.target.value
  group.value = value
  extra.hidden = value !== 'More'
})

return create('div', element => {
  element.className = 'radio-split'
  const left = create('div')
  const right = create('div')
  left.append(group, extra)
  right.append(create('antdwc-radio-group', group => {
    group.options = [
      { label: 'Apple', value: 'Apple' },
      { label: 'Pear', value: 'Pear' },
      { label: 'Orange', value: 'Orange' },
    ]
    group.optionType = 'button'
    group.vertical = true
    group.defaultValue = 'Apple'
  }))
  element.append(left, right)
})`

/** The inline input cannot live inside a `label` option, so it sits below the group. */
export const radioGroupMoreDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiogroup-more',
  title: '垂直单选组',
  description: 'vertical 组选项带动态输入框；输入框放在组下方，因为 options 的 label 只能是文本。',
  code,
  render: () => {
    const options = [
      { label: 'Apple', value: 'Apple' },
      { label: 'Pear', value: 'Pear' },
      { label: 'Orange', value: 'Orange', title: 'Orange' },
      { label: 'More...', value: 'More' },
    ]
    const group = create('antdwc-radio-group', (element) => {
      element.options = options
      element.vertical = true
      element.value = 'Apple'
    })
    const extra = create('antdwc-input', (element) => {
      element.placeholder = 'Please input'
      element.hidden = true
      element.className = 'radio-more-input'
    })
    group.addEventListener('antdwc-change', (event) => {
      const value = (event as CustomEvent).detail.target.value
      group.value = value
      extra.hidden = value !== 'More'
    })
    return create('div', (element) => {
      element.className = 'radio-split'
      const left = create('div')
      const right = create('div')
      left.append(group, extra)
      right.append(create('antdwc-radio-group', (groupElement) => {
        groupElement.options = [
          { label: 'Apple', value: 'Apple' },
          { label: 'Pear', value: 'Pear' },
          { label: 'Orange', value: 'Orange' },
        ]
        groupElement.optionType = 'button'
        groupElement.vertical = true
        groupElement.defaultValue = 'Apple'
      }))
      element.append(left, right)
    })
  },
}
