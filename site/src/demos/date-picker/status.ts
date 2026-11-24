import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const code = `const width = {root: {width: '100%'}}
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-date-picker', picker => { picker.status = 'error'; picker.styles = width }),
    create('antdwc-date-picker', picker => { picker.status = 'warning'; picker.styles = width }),
    create('antdwc-range-picker', picker => { picker.status = 'error'; picker.styles = width }),
    create('antdwc-range-picker', picker => { picker.status = 'warning'; picker.styles = width }),
  )
})`

/** Error / warning status on single and range pickers. */
export const statusDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'status',
  title: '状态',
  description: '`status="error"` / `"warning"` 分别给单框和范围框加状态类；`styles.root.width` 拉满整行。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.className = 'date-picker-demo-full'
    element.append(
      create('antdwc-date-picker', (picker) => {
        picker.status = 'error'
        picker.styles = {root: {width: '100%'}}
      }),
      create('antdwc-date-picker', (picker) => {
        picker.status = 'warning'
        picker.styles = {root: {width: '100%'}}
      }),
      create('antdwc-range-picker', (picker) => {
        picker.status = 'error'
        picker.styles = {root: {width: '100%'}}
      }),
      create('antdwc-range-picker', (picker) => {
        picker.status = 'warning'
        picker.styles = {root: {width: '100%'}}
      }),
    )
  }),
}
