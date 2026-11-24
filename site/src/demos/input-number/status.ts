import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-number-demo.css'

const code = `const make = (status, prefix) => create('antdwc-input-number', element => {
  element.status = status
  element.className = 'input-number-demo-wide'
  if (prefix) element.setAttribute('prefix', prefix)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    make('error'),
    make('warning'),
    make('error', '⏱'),
    make('warning', '⏱'),
  )
})`

/** Error and warning status with and without prefix. */
export const statusInputNumberDemo: DemoDefinition = {
  component: 'input-number',
  slug: 'status',
  title: '状态',
  description: 'status=error / warning 驱动边框颜色，prefix 用字符代替图标。',
  code,
  render: () => {
    const make = (status: 'error' | 'warning', prefix?: string) =>
      create('antdwc-input-number', (element) => {
        element.status = status
        element.className = 'input-number-demo-wide'
        if (prefix) element.setAttribute('prefix', prefix)
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        make('error'),
        make('warning'),
        make('error', '⏱'),
        make('warning', '⏱'),
      )
    })
  },
}
