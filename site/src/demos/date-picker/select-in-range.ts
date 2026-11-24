import dayjs, {type Dayjs} from 'dayjs'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './date-picker-demo.css'

const code = `const getYearMonth = date => date.year() * 12 + date.month()

const disabled7Days = (current, {from, type}) => {
  if (!from) return false
  const minDate = from.add(-6, 'days')
  const maxDate = from.add(6, 'days')
  if (type === 'year') return current.year() < minDate.year() || current.year() > maxDate.year()
  if (type === 'month') return getYearMonth(current) < getYearMonth(minDate) || getYearMonth(current) > getYearMonth(maxDate)
  return Math.abs(current.diff(from, 'days')) >= 7
}

const disabled6Months = (current, {from, type}) => {
  if (!from) return false
  const minDate = from.add(-5, 'months')
  const maxDate = from.add(5, 'months')
  if (type === 'year') return current.year() < minDate.year() || current.year() > maxDate.year()
  return getYearMonth(current) < getYearMonth(minDate) || getYearMonth(current) > getYearMonth(maxDate)
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    create('antdwc-typography', title => {
      title.level = 5
      title.textContent = '7 days range'
    }),
    create('antdwc-range-picker', picker => { picker.disabledDate = disabled7Days }),
    create('antdwc-typography', title => {
      title.level = 5
      title.textContent = '6 months range'
    }),
    create('antdwc-range-picker', picker => { picker.picker = 'month'; picker.disabledDate = disabled6Months }),
  )
})`

/** disabledDate uses `info.from` to keep the second date near the first. */
export const selectInRangeDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'select-in-range',
  title: '限定范围选择',
  description: '`disabledDate` 的 `info.from` 表示已选起点，据此只允许前后 7 天或前后 6 个月。',
  code,
  render: () => {
    const getYearMonth = (date: Dayjs) => date.year() * 12 + date.month()
    const disabled7Days = (current: Dayjs, info: {from?: Dayjs; type: 'year' | 'month' | 'date'}) => {
      if (!info.from) return false
      const minDate = info.from.add(-6, 'days')
      const maxDate = info.from.add(6, 'days')
      if (info.type === 'year') return current.year() < minDate.year() || current.year() > maxDate.year()
      if (info.type === 'month') {
        return getYearMonth(current) < getYearMonth(minDate) || getYearMonth(current) > getYearMonth(maxDate)
      }
      return Math.abs(current.diff(info.from, 'days')) >= 7
    }
    const disabled6Months = (current: Dayjs, info: {from?: Dayjs; type: 'year' | 'month' | 'date'}) => {
      if (!info.from) return false
      const minDate = info.from.add(-5, 'months')
      const maxDate = info.from.add(5, 'months')
      if (info.type === 'year') return current.year() < minDate.year() || current.year() > maxDate.year()
      return getYearMonth(current) < getYearMonth(minDate) || getYearMonth(current) > getYearMonth(maxDate)
    }
    const title = (text: string) => create('h5', (element) => {
      element.textContent = text
    })
    return stack(
      title('7 days range'),
      create('antdwc-range-picker', (element) => { element.disabledDate = disabled7Days as never }),
      title('6 months range'),
      create('antdwc-range-picker', (element) => {
        element.picker = 'month'
        element.disabledDate = disabled6Months as never
      }),
    )
  },
}
