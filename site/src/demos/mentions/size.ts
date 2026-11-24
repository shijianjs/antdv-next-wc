import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const make = (size, placeholder) => create('antdwc-mentions', element => {
  if (size) element.size = size
  element.placeholder = placeholder
  element.style.width = '100%'
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    make('large', 'large size'),
    make(undefined, 'default size'),
    make('small', 'small size'),
  )
})`

/** Three Mentions sizes. */
export const sizeMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'size',
  title: '尺寸',
  description: 'large / 默认 / small 三档高度，宽度铺满容器。',
  code,
  render: () => {
    const make = (size: 'large' | 'small' | undefined, placeholder: string) =>
      create('antdwc-mentions', (element) => {
        if (size) element.size = size
        element.placeholder = placeholder
        element.style.width = '100%'
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        make('large', 'large size'),
        make(undefined, 'default size'),
        make('small', 'small size'),
      )
    })
  },
}
