import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, row, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const classes = { root: 'custom-color-picker' }

const normal = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.classes = classes
  element.styles = { popup: { root: { border: '1px solid #fff' } } }
  element.arrow = false
})

const large = create('antdwc-color-picker', element => {
  element.value = '#722ed1'
  element.size = 'large'
  element.classes = classes
  element.styles = info => info?.props?.size === 'large'
    ? { popup: { root: { border: '1px solid #722ed1' } } }
    : {}
  element.arrow = false
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(normal, large)
})`

/** Semantic classes plus object and callback style forms. */
export const styleClassColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'style-class',
  title: '自定义样式',
  description: 'classes.root 挂到触发器；styles 对象给弹层白边，第二个 large picker 用 styles 函数返回紫色边框。',
  code,
  render: () => {
    const state = stateLine('normal')
    const classes = {root: 'custom-color-picker'}
    const normal = colorPicker((element) => {
      element.value = '#1677ff'
      element.classes = classes
      element.styles = {popup: {root: {border: '1px solid #fff'}}}
      element.arrow = false
    })
    const large = colorPicker((element) => {
      element.value = '#722ed1'
      element.size = 'large'
      element.classes = classes
      element.styles = (info: {props?: {size?: string}}) => (
        info?.props?.size === 'large'
          ? {popup: {root: {border: '1px solid #722ed1'}}}
          : {}
      )
      element.arrow = false
    })
    syncValue(normal, value => {
      state.textContent = `normal=${String(value)}`
    })
    syncValue(large, value => {
      state.textContent = `large=${String(value)}`
    })
    return row(normal, large, state)
  },
}
