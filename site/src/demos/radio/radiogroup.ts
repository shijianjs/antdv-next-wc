import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { value: 1, label: '📈 LineChat' },
  { value: 2, label: '🔵 DotChart' },
  { value: 3, label: '📊 BarChart' },
  { value: 4, label: '🥧 PieChart' },
]

const code = `const options = [
  { value: 1, label: '📈 LineChat' },
  { value: 2, label: '🔵 DotChart' },
  { value: 3, label: '📊 BarChart' },
  { value: 4, label: '🥧 PieChart' },
]

return create('antdwc-radio-group', element => {
  element.value = 1
  element.options = options
  element.addEventListener('antdwc-change', event => {
    element.value = event.detail.target.value
  })
})`

/** The upstream scoped `labelRender` has no WC equivalent, so emoji stand in for icons. */
export const radioGroupDemo: DemoDefinition = {
  component: 'radio',
  slug: 'radiogroup',
  title: '单选组',
  description: 'options 驱动一组互斥选项；图标用 emoji 占位，规避不可用的 labelRender 作用域插槽。',
  code,
  render: () => create('antdwc-radio-group', (element) => {
    element.value = 1
    element.options = options
    element.addEventListener('antdwc-change', (event) => {
      element.value = (event as CustomEvent).detail.target.value
    })
  }),
}
