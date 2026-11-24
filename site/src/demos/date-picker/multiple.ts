import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stack} from './shared'
import './date-picker-demo.css'

const code = `const values = [
  window.dayjs('2000-01-01'),
  window.dayjs('2000-01-03'),
  window.dayjs('2000-01-05'),
]
const make = size => create('antdwc-date-picker', element => {
  element.multiple = true
  element.size = size
  element.maxTagCount = 'responsive'
  element.value = values
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(make('small'), make('medium'), make('large'))
})`

/** Multiple date selection with responsive tags in three sizes. */
export const multipleDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'multiple',
  title: '多选',
  description: '`multiple` + `maxTagCount="responsive"`，三行分别是 small / medium / large。',
  code,
  render: () => {
    const values = [day('2000-01-01'), day('2000-01-03'), day('2000-01-05')]
    return stack(
      ...(['small', 'medium', 'large'] as const).map(size => create('antdwc-date-picker', (element) => {
        element.multiple = true
        element.size = size
        element.maxTagCount = 'responsive'
        element.value = values
      })),
    )
  },
}
