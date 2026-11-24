import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './date-picker-demo.css'

const code = `const make = (tag, label, configure) => create(tag, picker => {
  configure?.(picker)
  picker.append(slot('renderExtraFooter', label))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    make('antdwc-date-picker', 'extra footer'),
    make('antdwc-date-picker', 'extra footer', picker => { picker.showTime = true }),
    make('antdwc-range-picker', 'extra footer'),
    make('antdwc-range-picker', 'extra footer', picker => { picker.showTime = true }),
    make('antdwc-date-picker', 'extra footer', picker => { picker.picker = 'month' }),
  )
})`

/** Static renderExtraFooter on every picker shape. */
export const extraFooterDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'extra-footer',
  title: '额外页脚',
  description: '`renderExtraFooter` 用原生 slot 写入固定页脚，单框、范围框、showTime 与月份面板都支持。',
  code,
  render: () => {
    const footer = () => slot('renderExtraFooter', 'extra footer')
    return stack(
      create('antdwc-date-picker', (element) => { element.append(footer()) }),
      create('antdwc-date-picker', (element) => {
        element.showTime = true
        element.append(footer())
      }),
      create('antdwc-range-picker', (element) => { element.append(footer()) }),
      create('antdwc-range-picker', (element) => {
        element.showTime = true
        element.append(footer())
      }),
      create('antdwc-date-picker', (element) => {
        element.picker = 'month'
        element.append(footer())
      }),
    )
  },
}
