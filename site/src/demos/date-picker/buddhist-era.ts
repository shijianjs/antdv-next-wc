import dayjs from 'dayjs'
import buddhistEra from 'dayjs/plugin/buddhistEra'
import datePickerEn from 'antdv-next/dist/date-picker/locale/en_US'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {day, stack} from './shared'
import './date-picker-demo.css'

dayjs.extend(buddhistEra)

const buddhistLocale = {
  ...datePickerEn,
  lang: {
    ...datePickerEn.lang,
    fieldDateFormat: 'BBBB-MM-DD',
    fieldDateTimeFormat: 'BBBB-MM-DD HH:mm:ss',
    yearFormat: 'BBBB',
    cellYearFormat: 'BBBB',
  },
}

const code = `const locale = {
  ...window.antdwcDatePickerEn,
  lang: {
    ...window.antdwcDatePickerEn.lang,
    fieldDateFormat: 'BBBB-MM-DD',
    fieldDateTimeFormat: 'BBBB-MM-DD HH:mm:ss',
    yearFormat: 'BBBB',
    cellYearFormat: 'BBBB',
  },
}
const make = showTime => create('antdwc-date-picker', element => {
  element.locale = locale
  element.value = window.dayjs('2024-01-01')
  if (showTime) element.showTime = true
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(make(false), make(true), make(false), make(true))
})`

/** Buddhist-era year formatting through the DatePicker locale prop. */
export const buddhistEraDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'buddhist-era',
  title: '佛历',
  description: '上游用 locale / ConfigProvider 把年份显示为佛历；WC 侧没有 ConfigProvider 标签，四个选择器统一通过完整 `locale` 的 `BBBB` 字段格式展示。',
  code,
  render: () => {
    const make = (showTime: boolean) => create('antdwc-date-picker', (element) => {
      element.locale = buddhistLocale as never
      element.value = day('2024-01-01')
      if (showTime) element.showTime = true
    })
    return stack(make(false), make(true), make(false), make(true))
  },
}
