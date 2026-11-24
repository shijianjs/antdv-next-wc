import {h} from 'vue'
import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const code = `const glyph = () => window.h('span', {style: {color: '#1677ff'}}, '☺')

const single = (config, suffix, prefix) => create('antdwc-date-picker', picker => {
  config?.(picker)
  if (suffix === 'icon') picker.suffix = glyph()
  else if (suffix) picker.suffix = suffix
  if (prefix === 'icon') picker.append(slot('prefix', '☺'))
  else if (prefix) picker.append(slot('prefix', prefix))
})

const range = (config, suffix, prefix) => create('antdwc-range-picker', picker => {
  config?.(picker)
  if (suffix === 'icon') picker.suffix = glyph()
  else if (suffix) picker.suffix = suffix
  if (prefix === 'icon') picker.append(slot('prefix', '☺'))
  else if (prefix) picker.append(slot('prefix', prefix))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    single(null, 'icon'),
    single(picker => { picker.picker = 'month' }, 'icon'),
    range(null, 'icon'),
    single(picker => { picker.picker = 'week' }, 'icon'),
    single(null, 'ab'),
    single(picker => { picker.picker = 'month' }, 'ab'),
    range(null, 'ab'),
    single(picker => { picker.picker = 'week' }, 'ab'),
    single(picker => { picker.picker = 'week' }, null, 'icon'),
    single(picker => { picker.picker = 'week' }, null, 'Event Period'),
    range(picker => { picker.picker = 'week' }, null, 'icon'),
    range(picker => { picker.picker = 'week' }, null, 'Event Period'),
  )
})`

/** Icon and text suffixes, plus prefix slots on week pickers. */
export const suffixDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'suffix',
  title: '前后缀',
  description: '`suffix` 接受 VNode 或字符串；`prefix` 用原生 slot，范围选择器同样支持。图标用 `☺` 占位。',
  code,
  render: () => {
    const glyph = () => h('span', {style: {color: '#1677ff'}}, '☺')
    const prefixGlyph = () => slot('prefix', '☺')
    const makeSingle = (
      configure?: (picker: HTMLElementTagNameMap['antdwc-date-picker']) => void,
      suffix?: 'icon' | string,
      prefix?: 'icon' | string,
    ) => create('antdwc-date-picker', (picker) => {
      configure?.(picker)
      if (suffix === 'icon') picker.suffix = glyph()
      else if (suffix) picker.suffix = suffix
      if (prefix === 'icon') picker.append(prefixGlyph())
      else if (prefix) picker.append(slot('prefix', prefix))
    })
    const makeRange = (
      configure?: (picker: HTMLElementTagNameMap['antdwc-range-picker']) => void,
      suffix?: 'icon' | string,
      prefix?: 'icon' | string,
    ) => create('antdwc-range-picker', (picker) => {
      configure?.(picker)
      if (suffix === 'icon') picker.suffix = glyph()
      else if (suffix) picker.suffix = suffix
      if (prefix === 'icon') picker.append(prefixGlyph())
      else if (prefix) picker.append(slot('prefix', prefix))
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.align = 'flex-start'
      element.append(
        makeSingle(undefined, 'icon'),
        makeSingle(picker => { picker.picker = 'month' }, 'icon'),
        makeRange(undefined, 'icon'),
        makeSingle(picker => { picker.picker = 'week' }, 'icon'),
        makeSingle(undefined, 'ab'),
        makeSingle(picker => { picker.picker = 'month' }, 'ab'),
        makeRange(undefined, 'ab'),
        makeSingle(picker => { picker.picker = 'week' }, 'ab'),
        makeSingle(picker => { picker.picker = 'week' }, undefined, 'icon'),
        makeSingle(picker => { picker.picker = 'week' }, undefined, 'Event Period'),
        makeRange(picker => { picker.picker = 'week' }, undefined, 'icon'),
        makeRange(picker => { picker.picker = 'week' }, undefined, 'Event Period'),
      )
    })
  },
}
