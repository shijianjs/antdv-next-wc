import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const result = create('antdwc-tag', element => {
  element.color = 'blue'
  element.append('last event: (none)')
})

const log = (name, payload) => {
  result.textContent = name + ': ' + JSON.stringify(payload)
  result.append('')
}

const block = (title, input) =>
  create('antdwc-flex', element => {
    element.vertical = true
    element.gap = 'small'
    element.append(
      create('antdwc-typography-title', heading => {
        heading.level = 5
        heading.append(title)
      }),
      input,
    )
  })

const otp = props => create('antdwc-input-otp', input => {
  Object.assign(input, props)
  input.addEventListener('antdwc-change', event => log('change', event.detail))
  input.addEventListener('antdwc-input', event => log('input', event.detail))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    block('With formatter (Upcase)', otp({
      formatter: value => value.toUpperCase(),
    })),
    block('With Disabled', otp({ disabled: true })),
    block('With Length (8)', otp({ length: 8 })),
    block('With variant', otp({ variant: 'filled' })),
    block('With custom display character', otp({ mask: '*' })),
    block('With custom separator', otp({ separator: '/' })),
    block('With custom function separator', otp({
      separator: index => (index % 2 ? '/' : '-'),
    })),
    result,
  )
})`

/** OTP is its own tag; change and input stay two separate CustomEvents. */
export const otpInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'otp',
  title: '一次性密码框',
  description: 'antdwc-input-otp 支持 formatter、mask、length、variant 与函数式 separator。',
  code,
  render: () => {
    const result = create('antdwc-tag', (element) => {
      element.color = 'blue'
      element.append('last event: (none)')
    })
    const log = (name: string, payload: unknown) => {
      result.textContent = `${name}: ${JSON.stringify(payload)}`
    }

    const block = (title: string, input: HTMLElement) =>
      create('antdwc-flex', (element) => {
        element.vertical = true
        element.gap = 'small'
        element.append(
          create('antdwc-typography-title', (heading) => {
            heading.level = 5
            heading.append(title)
          }),
          input,
        )
      })

    const otp = (props: {
      formatter?: (value: string) => string
      disabled?: boolean
      length?: number
      variant?: 'filled'
      mask?: string
      separator?: string | ((index: number) => string)
    }) =>
      create('antdwc-input-otp', (input) => {
        if (props.formatter) input.formatter = props.formatter
        if (props.disabled) input.disabled = true
        if (props.length) input.length = props.length
        if (props.variant) input.variant = props.variant
        if (props.mask) input.mask = props.mask
        if (props.separator) input.separator = props.separator
        input.addEventListener('antdwc-change', (event) => log('change', (event as CustomEvent).detail))
        input.addEventListener('antdwc-input', (event) => log('input', (event as CustomEvent).detail))
      })

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        block('With formatter (Upcase)', otp({ formatter: (value) => value.toUpperCase() })),
        block('With Disabled', otp({ disabled: true })),
        block('With Length (8)', otp({ length: 8 })),
        block('With variant', otp({ variant: 'filled' })),
        block('With custom display character', otp({ mask: '*' })),
        block('With custom separator', otp({ separator: '/' })),
        block('With custom function separator', otp({ separator: (index) => (index % 2 ? '/' : '-') })),
        result,
      )
    })
  },
}
