import {h, type VNode} from 'vue'
import type {Dayjs} from 'dayjs'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const code = `const renderCell = (current, info) => {
  if (info.type !== 'date') return info.originNode
  return window.h('div', {
    class: 'ant-picker-cell-inner date-picker-demo-cell',
    style: {border: '1px solid #52c41a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%'},
  }, String(current.date()))
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'flex-start'
  element.append(
    create('antdwc-date-picker', picker => { picker.cellRender = renderCell }),
    create('antdwc-range-picker', picker => { picker.cellRender = renderCell }),
  )
})`

/** cellRender replaces the date cell content for single and range pickers. */
export const cellRenderDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'cell-render',
  title: '自定义单元格',
  description: '`cellRender` 属性接收 `(current, info)`，非日期类型直接返回 `info.originNode`，日期格用绿色圆圈包住数字。',
  code,
  render: () => {
    const renderCell = (current: Dayjs, info: {type: string; originNode: VNode}) => {
      if (info.type !== 'date') return info.originNode
      return h('div', {
        class: 'ant-picker-cell-inner date-picker-demo-cell',
        style: {
          border: '1px solid #52c41a',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        },
      }, String(current.date()))
    }
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.align = 'flex-start'
      element.append(
        create('antdwc-date-picker', (picker) => { picker.cellRender = renderCell as never }),
        create('antdwc-range-picker', (picker) => { picker.cellRender = renderCell as never }),
      )
    })
  },
}
