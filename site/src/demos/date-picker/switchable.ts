import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const options = [
  {label: 'Time', value: 'time'},
  {label: 'Date', value: 'date'},
  {label: 'Week', value: 'week'},
  {label: 'Month', value: 'month'},
  {label: 'Quarter', value: 'quarter'},
  {label: 'Year', value: 'year'},
]

const code = `const options = [
  {label: 'Time', value: 'time'},
  {label: 'Date', value: 'date'},
  {label: 'Week', value: 'week'},
  {label: 'Month', value: 'month'},
  {label: 'Quarter', value: 'quarter'},
  {label: 'Year', value: 'year'},
]

const pickerSlot = create('span', element => {
  element.className = 'date-picker-demo-field'
})

const makePicker = type => {
  if (type === 'time') return create('antdwc-time-picker')
  if (type === 'date') return create('antdwc-date-picker')
  return create('antdwc-date-picker', element => {
    element.picker = type
  })
}

const select = create('antdwc-select', element => {
  element.value = 'time'
  element.options = options
  element.setAttribute('aria-label', 'Picker Type')
})
select.addEventListener('antdwc-update-value', event => {
  pickerSlot.replaceChildren(makePicker(event.detail))
})
pickerSlot.append(makePicker('time'))

return create('div', element => {
  element.className = 'date-picker-demo-shell'
  element.append(create('antdwc-flex', row => {
    row.gap = 'small'
    row.align = 'center'
    row.append(select, pickerSlot)
  }))
})`

/** A Select switches the picker type, including TimePicker for `time`. */
export const switchableDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'switchable',
  title: '选择器切换',
  description: '`antdwc-select` 的 `antdwc-update-value` 驱动右侧选择器在 time / date / week / month / quarter / year 间切换。',
  code,
  render: () => {
    const pickerSlot = create('span', (element) => {
      element.className = 'date-picker-demo-field'
    })
    const makePicker = (type: string): HTMLElement => {
      if (type === 'time') return create('antdwc-time-picker')
      if (type === 'date') return create('antdwc-date-picker')
      return create('antdwc-date-picker', (element) => {
        element.picker = type as 'week'
      })
    }
    const select = create('antdwc-select', (element) => {
      element.value = 'time'
      element.options = options
      element.setAttribute('aria-label', 'Picker Type')
    })
    select.addEventListener('antdwc-update-value', (event) => {
      pickerSlot.replaceChildren(makePicker((event as CustomEvent).detail as string))
    })
    pickerSlot.append(makePicker('time'))
    return create('div', (element) => {
      element.className = 'date-picker-demo-shell'
      element.append(create('antdwc-flex', (row) => {
        row.gap = 'small'
        row.align = 'center'
        row.append(select, pickerSlot)
      }))
    })
  },
}
