import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const code = `const wrap = (trigger) => create('antdwc-tooltip', element => {
  element.append(slot('title', 'Thanks for using antd. Have a nice day !'), trigger)
})
const row = create('div', element => { element.className = 'tooltip-disabled-row' })
row.append(
  wrap(create('antdwc-button', element => { element.disabled = true; element.append('Disabled') })),
  wrap(create('antdwc-input', element => { element.disabled = true; element.placeholder = 'disabled' })),
  wrap(create('antdwc-input-number', element => { element.disabled = true; element.value = 1 })),
  wrap(create('antdwc-checkbox', element => { element.disabled = true })),
  wrap(create('antdwc-select', element => {
    element.disabled = true
    element.options = [{ value: 'option', label: 'Option' }]
    element.value = 'option'
  })),
)
return row`

export const disabledChildrenTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'disabled-children',
  title: '禁用子元素',
  description: '按钮、输入框、数字框、复选框、下拉都禁用；Tooltip 的触发包裹层仍可悬停。',
  code,
  render: () => {
    const wrap = (trigger: Node) => create('antdwc-tooltip', (element) => {
      element.append(slot('title', 'Thanks for using antd. Have a nice day !'), trigger)
    })
    const row = create('div', (element) => { element.className = 'tooltip-disabled-row' })
    row.append(
      wrap(create('antdwc-button', (element) => {
        element.disabled = true
        element.append('Disabled')
      })),
      wrap(create('antdwc-input', (element) => {
        element.disabled = true
        element.placeholder = 'disabled'
      })),
      wrap(create('antdwc-input-number', (element) => {
        element.disabled = true
        element.value = 1
      })),
      wrap(create('antdwc-checkbox', (element) => { element.disabled = true })),
      wrap(create('antdwc-select', (element) => {
        element.disabled = true
        element.options = [{value: 'option', label: 'Option'}]
        element.value = 'option'
      })),
    )
    return row
  },
}
