import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './date-picker-demo.css'

type Size = 'large' | 'medium' | 'small'

const code = `const sizes = ['large', 'medium', 'small']
const group = create('antdwc-radio-group', element => {
  element.value = 'medium'
  element.options = sizes.map(size => ({value: size, label: size}))
})

const pickers = [
  create('antdwc-date-picker'),
  create('antdwc-date-picker', picker => { picker.picker = 'month' }),
  create('antdwc-range-picker'),
  create('antdwc-date-picker', picker => { picker.picker = 'week' }),
]

group.addEventListener('antdwc-change', event => {
  const size = event.detail.target.value
  for (const picker of pickers) picker.size = size
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(group, ...pickers)
})`

/** Radio group drives four picker sizes. */
export const sizeDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'size',
  title: '尺寸',
  description: '`antdwc-radio-group` 的 change 同时修改单框、月框、范围框和周框的 size。',
  code,
  render: () => {
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'medium'
      element.options = (['large', 'medium', 'small'] as const).map(size => ({value: size, label: size}))
    })
    const pickers = [
      create('antdwc-date-picker'),
      create('antdwc-date-picker', (element) => { element.picker = 'month' }),
      create('antdwc-range-picker'),
      create('antdwc-date-picker', (element) => { element.picker = 'week' }),
    ]
    group.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {target?: {value?: Size}}
      const size = detail?.target?.value
      if (size) for (const picker of pickers) picker.size = size
    })
    return stack(group, ...pickers)
  },
}
