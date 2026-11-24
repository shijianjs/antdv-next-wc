import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const form = create('antdwc-form', element => {
  element.layout = 'vertical'
  element.className = 'input-number-demo-form'
})

const item = create('antdwc-form-item', element => {
  element.label = 'Suffix with feedback'
  element.validateStatus = 'success'
  element.hasFeedback = true
})

item.append(create('antdwc-input-number', number => {
  number.value = 100
  number.suffix = 'RMB'
  number.className = 'input-number-demo-wide'
}))

form.append(item)
return form`

/** Form feedback icon with an InputNumber suffix. */
export const feedbackSuffixInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'feedback-suffix-debug',
  title: '反馈后缀 Debug',
  description: 'FormItem 的 hasFeedback 与 validateStatus=success 同时保留 suffix。',
  code,
  render: () => {
    const form = create('antdwc-form', (element) => {
      element.layout = 'vertical'
      element.className = 'input-number-demo-form'
    })
    const item = create('antdwc-form-item', (element) => {
      element.label = 'Suffix with feedback'
      element.validateStatus = 'success'
      element.hasFeedback = true
    })
    item.append(create('antdwc-input-number', (number) => {
      number.value = 100
      number.suffix = 'RMB'
      number.className = 'input-number-demo-wide'
    }))
    form.append(item)
    return form
  },
}
