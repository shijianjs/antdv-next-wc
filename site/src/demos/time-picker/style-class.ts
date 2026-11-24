import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {timeOf} from './shared'
import './time-picker-demo.css'

const code = `const styles = {root: {borderColor: '#1677ff', boxShadow: '0 0 0 2px rgba(22,119,255,.12)'}}
const largeStyles = () => ({
  root: {borderColor: '#52c41a', boxShadow: '0 0 0 2px rgba(82,196,26,.12)'},
})

const picker = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.className = 'time-picker-demo-root'
  element.styles = styles
})

const large = create('antdwc-time-picker', element => {
  element.defaultValue = window.dayjs().hour(12).minute(8).second(23).millisecond(0)
  element.size = 'large'
  element.styles = largeStyles
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(picker, large)
})`

/** Semantic styles plus a class hook. */
export const styleClassTimePickerDemo: DemoDefinition = {
  component: 'time-picker',
  slug: 'style-class',
  title: '样式与类名',
  description:
    '`styles.root` 写语义样式，`className="time-picker-demo-root"` 同时改宽度；第二个用函数式 `styles` 返回绿色描边。',
  code,
  render: () => {
    const styles = {root: {borderColor: '#1677ff', boxShadow: '0 0 0 2px rgba(22,119,255,.12)'}}
    const largeStyles = () => ({
      root: {borderColor: '#52c41a', boxShadow: '0 0 0 2px rgba(82,196,26,.12)'},
    })
    const picker = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
      element.className = 'time-picker-demo-root'
      element.styles = styles
    })
    const large = create('antdwc-time-picker', (element) => {
      element.defaultValue = timeOf(12, 8, 23)
      element.size = 'large'
      element.styles = largeStyles as never
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(picker, large)
    })
  },
}
