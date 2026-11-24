import dayjs, {type Dayjs} from 'dayjs'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './date-picker-demo.css'

const code = `const range = (start, end) => {
  const values = []
  for (let i = start; i < end; i++) values.push(i)
  return values
}
const disabledDate = current => current && current < window.dayjs().endOf('day')
const disabledMonthDate = current => current && current < window.dayjs().startOf('month')
const disabledTime = () => ({
  disabledHours: () => range(0, 24).splice(4, 20),
  disabledMinutes: () => range(30, 60),
  disabledSeconds: () => [55, 56],
})
const disabledRangeTime = (_, type) => type === 'start'
  ? {disabledHours: () => range(0, 60).splice(4, 20), disabledMinutes: () => range(30, 60), disabledSeconds: () => [55, 56]}
  : {disabledHours: () => range(0, 60).splice(20, 4), disabledMinutes: () => range(0, 31), disabledSeconds: () => [55, 56]}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    create('antdwc-date-picker', picker => {
      picker.format = 'YYYY-MM-DD HH:mm:ss'
      picker.disabledDate = disabledDate
      picker.disabledTime = disabledTime
      picker.showTime = {defaultOpenValue: window.dayjs().hour(0).minute(0).second(0)}
    }),
    create('antdwc-date-picker', picker => { picker.picker = 'month'; picker.disabledDate = disabledMonthDate }),
    create('antdwc-range-picker', picker => { picker.disabledDate = disabledDate }),
    create('antdwc-range-picker', picker => {
      picker.disabledDate = disabledDate
      picker.disabledTime = disabledRangeTime
      picker.showTime = {hideDisabledOptions: true, defaultOpenValue: [window.dayjs().hour(0).minute(0).second(0), window.dayjs().hour(11).minute(59).second(59)]}
      picker.format = 'YYYY-MM-DD HH:mm:ss'
    }),
  )
})`

/** disabledDate / disabledTime across single and range pickers. */
export const disabledDateDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'disabled-date',
  title: '禁用日期',
  description: '`disabledDate` 禁止今天之前与本月之前；`disabledTime` 按小时/分/秒段禁用，范围版本按 start/end 分别计算。',
  code,
  render: () => {
    const range = (start: number, end: number) => {
      const values: number[] = []
      for (let i = start; i < end; i++) values.push(i)
      return values
    }
    const disabledDate = (current: Dayjs | undefined) => Boolean(current && current < dayjs().endOf('day'))
    const disabledMonthDate = (current: Dayjs | undefined) => Boolean(current && current < dayjs().startOf('month'))
    const disabledTime = () => ({
      disabledHours: () => range(0, 24).splice(4, 20),
      disabledMinutes: () => range(30, 60),
      disabledSeconds: () => [55, 56],
    })
    const disabledRangeTime = (_: unknown, type: 'start' | 'end') => type === 'start'
      ? {disabledHours: () => range(0, 60).splice(4, 20), disabledMinutes: () => range(30, 60), disabledSeconds: () => [55, 56]}
      : {disabledHours: () => range(0, 60).splice(20, 4), disabledMinutes: () => range(0, 31), disabledSeconds: () => [55, 56]}
    const startTime = dayjs().hour(0).minute(0).second(0).millisecond(0)
    const endTime = dayjs().hour(11).minute(59).second(59).millisecond(0)
    return stack(
      create('antdwc-date-picker', (element) => {
        element.format = 'YYYY-MM-DD HH:mm:ss'
        element.disabledDate = disabledDate as never
        element.disabledTime = disabledTime as never
        element.showTime = {defaultOpenValue: startTime} as never
      }),
      create('antdwc-date-picker', (element) => {
        element.picker = 'month'
        element.disabledDate = disabledMonthDate as never
      }),
      create('antdwc-range-picker', (element) => {
        element.disabledDate = disabledDate as never
      }),
      create('antdwc-range-picker', (element) => {
        element.disabledDate = disabledDate as never
        element.disabledTime = disabledRangeTime as never
        element.showTime = {
          hideDisabledOptions: true,
          defaultOpenValue: [startTime, endTime],
        } as never
        element.format = 'YYYY-MM-DD HH:mm:ss'
      }),
    )
  },
}
