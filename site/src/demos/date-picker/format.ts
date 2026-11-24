import dayjs from 'dayjs'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stack} from './shared'
import './date-picker-demo.css'

const code = `const weekFormat = 'MM/DD'
const dateFormat = 'YYYY/MM/DD'
const customFormat = value => 'custom format: ' + value.format(dateFormat)
const customWeekFormat = value =>
  window.dayjs(value).startOf('week').format(weekFormat) + ' ~ ' +
  window.dayjs(value).endOf('week').format(weekFormat)

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    create('antdwc-date-picker', picker => {
      picker.value = window.dayjs('2015/01/01', 'YYYY/MM/DD')
      picker.format = dateFormat
    }),
    create('antdwc-date-picker', picker => {
      picker.value = window.dayjs('01/01/2015', 'DD/MM/YYYY')
      picker.format = ['DD/MM/YYYY', 'DD-MM-YYYY']
    }),
    create('antdwc-date-picker', picker => {
      picker.value = window.dayjs('2015/01', 'YYYY/MM')
      picker.picker = 'month'
      picker.format = 'YYYY/MM'
    }),
    create('antdwc-date-picker', picker => {
      picker.picker = 'week'
      picker.format = customWeekFormat
    }),
    create('antdwc-range-picker', picker => {
      picker.value = [window.dayjs('2015/01/01', 'YYYY/MM/DD'), window.dayjs('2015/01/01', 'YYYY/MM/DD')]
      picker.format = dateFormat
    }),
    create('antdwc-date-picker', picker => {
      picker.value = window.dayjs('2015/01/01', 'YYYY/MM/DD')
      picker.format = customFormat
    }),
  )
})`

/** String, array and function formats. */
export const formatDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'format',
  title: '日期格式',
  description: '`format` 接受字符串、字符串数组和函数；函数式格式直接接收 dayjs 值。',
  code,
  render: () => {
    const dateFormat = 'YYYY/MM/DD'
    const weekFormat = 'MM/DD'
    const customFormat = (value: {format: (format: string) => string}) => `custom format: ${value.format(dateFormat)}`
    const customWeekFormat = (value: unknown) => {
      const current = dayjs(value as never)
      return `${current.startOf('week').format(weekFormat)} ~ ${current.endOf('week').format(weekFormat)}`
    }
    return stack(
      create('antdwc-date-picker', (element) => {
        element.value = day('2015-01-01')
        element.format = dateFormat
      }),
      create('antdwc-date-picker', (element) => {
        element.value = day('2015-01-01')
        element.format = ['DD/MM/YYYY', 'DD-MM-YYYY']
      }),
      create('antdwc-date-picker', (element) => {
        element.value = day('2015-01-01')
        element.picker = 'month'
        element.format = 'YYYY/MM'
      }),
      create('antdwc-date-picker', (element) => {
        element.value = day('2026-11-25')
        element.picker = 'week'
        element.format = customWeekFormat as never
      }),
      create('antdwc-range-picker', (element) => {
        element.value = [day('2015-01-01'), day('2015-01-01')]
        element.format = dateFormat
      }),
      create('antdwc-date-picker', (element) => {
        element.value = day('2015-01-01')
        element.format = customFormat as never
      }),
    )
  },
}
