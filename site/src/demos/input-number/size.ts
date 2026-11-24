import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const make = size => create('antdwc-input-number', element => {
  element.value = 3
  element.min = 1
  element.max = 100000
  if (size) element.size = size
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(make('large'), make(), make('small'))
})`

/** Three sizes: large 40px, default 32px, small 24px. */
export const sizeInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'size',
  title: '三种大小',
  description: 'large / 默认 / small 三种高度，值各自受控。',
  code,
  render: () => {
    const make = (size?: 'large' | 'small') => create('antdwc-input-number', (element) => {
      element.value = 3
      element.min = 1
      element.max = 100000
      if (size) element.size = size
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'small'
      element.align = 'flex-start'
      element.append(make('large'), make(), make('small'))
    })
  },
}
