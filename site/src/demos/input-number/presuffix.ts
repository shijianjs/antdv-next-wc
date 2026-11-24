import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const make = configure => create('antdwc-input-number', element => {
  element.className = 'input-number-demo-wide'
  configure(element)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    make(number => { number.setAttribute('prefix', '￥') }),
    make(number => {
      number.setAttribute('prefix', '￥')
      number.suffix = 'RMB'
    }),
    make(number => {
      number.setAttribute('prefix', '￥')
      number.disabled = true
    }),
    make(number => { number.suffix = 'RMB' }),
  )
})`

/** Prefix and suffix are string props on the wrapper. */
export const presuffixInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'presuffix',
  title: '前缀/后缀',
  description: 'prefix / suffix 以字符串传入，禁用态同样保留前后缀。',
  code,
  render: () => {
    const make = (configure: (element: HTMLElementTagNameMap['antdwc-input-number']) => void) =>
      create('antdwc-input-number', (element) => {
        element.className = 'input-number-demo-wide'
        configure(element)
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        make((number) => { number.setAttribute('prefix', '￥') }),
        make((number) => {
          number.setAttribute('prefix', '￥')
          number.suffix = 'RMB'
        }),
        make((number) => {
          number.setAttribute('prefix', '￥')
          number.disabled = true
        }),
        make((number) => { number.suffix = 'RMB' }),
      )
    })
  },
}
