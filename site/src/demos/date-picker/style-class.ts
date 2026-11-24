import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const code = `const customClasses = {root: 'custom-datepicker-root'}
const stylesObject = {
  root: {border: '1px solid #1677ff', width: '200px'},
  input: {fontStyle: 'italic'},
  suffix: {opacity: 0.85},
}
const stylesFn = info => info.props.size === 'large'
  ? {
      root: {borderColor: '#722ed1'},
      popup: {container: {border: '1px solid #722ed1', borderRadius: '8px'}},
    }
  : {}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-date-picker', picker => {
      picker.placeholder = 'Object'
      picker.classes = customClasses
      picker.styles = stylesObject
    }),
    create('antdwc-date-picker', picker => {
      picker.placeholder = 'Function'
      picker.size = 'large'
      picker.classes = customClasses
      picker.styles = stylesFn
    }),
  )
})`

/** Object and function styles; the class is a hook, the visible border is inline. */
export const styleClassDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'style-class',
  title: '样式与类名',
  description: '对象式 `styles` 设边框、宽度、斜体输入与后缀透明度；函数式 `styles` 在 size=large 时返回紫色边框和 popup 容器。',
  code,
  render: () => {
    const customClasses = {root: 'custom-datepicker-root'}
    const stylesObject = {
      root: {border: '1px solid #1677ff', width: '200px'},
      input: {fontStyle: 'italic'},
      suffix: {opacity: 0.85},
    }
    const stylesFn = (info: {props: {size?: string}}) => info.props.size === 'large'
      ? {
          root: {borderColor: '#722ed1'},
          popup: {container: {border: '1px solid #722ed1', borderRadius: '8px'}},
        }
      : {}
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-date-picker', (picker) => {
          picker.placeholder = 'Object'
          picker.classes = customClasses as never
          picker.styles = stylesObject as never
        }),
        create('antdwc-date-picker', (picker) => {
          picker.placeholder = 'Function'
          picker.size = 'large'
          picker.classes = customClasses as never
          picker.styles = stylesFn as never
        }),
      )
    })
  },
}
