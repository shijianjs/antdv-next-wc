import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const options = [
  { value: 'afc163', label: 'afc163' },
  { value: 'zombieJ', label: 'zombieJ' },
  { value: 'yesmeck', label: 'yesmeck' },
]

const make = allowClear => {
  const element = create('antdwc-mentions', input => {
    input.value = 'Hello World'
    input.allowClear = allowClear
    input.style.width = '100%'
    input.options = options
    input.addEventListener('antdwc-update-value', event => {
      input.value = event.detail
    })
  })
  return element
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(make(true), make({ clearIcon: '⊗' }))
})`

/** allowClear with the default and a custom clear icon. */
export const allowClearMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'allow-clear',
  title: '可清除',
  description: 'allowClear 为 true 时显示默认清空按钮；也可用 clearIcon 替换为字符。',
  code,
  render: () => {
    const options = [
      {value: 'afc163', label: 'afc163'},
      {value: 'zombieJ', label: 'zombieJ'},
      {value: 'yesmeck', label: 'yesmeck'},
    ]
    const make = (allowClear: boolean | {clearIcon: string}) =>
      create('antdwc-mentions', (input) => {
        input.value = 'Hello World'
        input.allowClear = allowClear
        input.style.width = '100%'
        input.options = options
        input.addEventListener('antdwc-update-value', (event) => {
          input.value = (event as CustomEvent).detail
        })
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(make(true), make({clearIcon: '⊗'}))
    })
  },
}
