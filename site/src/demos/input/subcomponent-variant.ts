import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const section = (title, control) =>
  create('antdwc-flex', element => {
    element.vertical = true
    element.gap = 'small'
    element.append(
      create('antdwc-typography-text', label => {
        label.strong = true
        label.append(title)
      }),
      control,
    )
  })

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    section('Input.Search', create('antdwc-input-search', input => {
      input.placeholder = 'Filled'
      input.variant = 'filled'
      input.enterButton = true
      input.className = 'input-demo-search'
    })),
    section('Input.Password', create('antdwc-input-password', input => {
      input.placeholder = 'Filled'
      input.variant = 'filled'
      input.className = 'input-demo-control'
    })),
    section('Input.OTP', create('antdwc-input-otp', input => {
      input.defaultValue = '333333'
      input.variant = 'filled'
    })),
  )
})`

/**
 * ConfigProvider is intentionally not a WC wrapper; the same visual result is
 * obtained by passing `variant` to each subcomponent element directly.
 */
export const subcomponentVariantInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'subcomponent-variant',
  title: '子组件变体配置',
  description: 'Search / Password / OTP 各自用 variant 属性配色；WC 侧不新增 ConfigProvider 壳。',
  code,
  render: () => {
    const section = (title: string, control: HTMLElement) =>
      create('antdwc-flex', (element) => {
        element.vertical = true
        element.gap = 'small'
        element.append(
          create('antdwc-typography-text', (label) => {
            label.strong = true
            label.append(title)
          }),
          control,
        )
      })

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        section(
          'Input.Search',
          create('antdwc-input-search', (search) => {
            search.placeholder = 'Filled'
            search.variant = 'filled'
            search.enterButton = true
            search.className = 'input-demo-search'
          }),
        ),
        section(
          'Input.Password',
          create('antdwc-input-password', (input) => {
            input.placeholder = 'Filled'
            input.variant = 'filled'
            input.className = 'input-demo-control'
          }),
        ),
        section(
          'Input.OTP',
          create('antdwc-input-otp', (input) => {
            input.defaultValue = '333333'
            input.variant = 'filled'
          }),
        ),
      )
    })
  },
}
