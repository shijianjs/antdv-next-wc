import {h, type VNode} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './date-picker-demo.css'

const code = `const panelStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  minWidth: '260px',
  padding: '16px',
  border: '1px solid #1677ff',
  borderRadius: '8px',
  background: '#fff',
}
const buttonStyle = {
  padding: '4px 12px',
  border: '1px solid #1677ff',
  borderRadius: '6px',
  background: '#eff6ff',
  color: '#0958d9',
  cursor: 'pointer',
}

const MyDatePanel = props => window.h('div', {style: panelStyle}, [
  window.h('div', {style: {fontSize: '18px', fontWeight: '600'}}, 'The BEST Picker Panel'),
  window.h('div', {style: {display: 'flex', gap: '8px', flexWrap: 'wrap'}}, [1, 10, 20].map(day =>
    window.h('button', {
      style: buttonStyle,
      onClick: () => props.onSelect(window.dayjs().date(day)),
    }, 'Day ' + day),
  )),
])

return create('antdwc-date-picker', element => {
  element.showNow = false
  element.components = {date: MyDatePanel}
})`

/** A custom date panel replaces the built-in calendar. */
export const componentsDatePickerDemo: DemoDefinition = {
  component: 'date-picker',
  slug: 'components',
  title: '自定义面板',
  description: '`components.date` 换成函数式 Vue 组件；面板自己渲染三个日期按钮，选中后调用 `onSelect`。',
  code,
  render: () => {
    const panelStyle = {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      minWidth: '260px',
      padding: '16px',
      border: '1px solid #1677ff',
      borderRadius: '8px',
      background: '#fff',
    }
    const buttonStyle = {
      padding: '4px 12px',
      border: '1px solid #1677ff',
      borderRadius: '6px',
      background: '#eff6ff',
      color: '#0958d9',
      cursor: 'pointer',
    }
    const MyDatePanel = (props: {onSelect?: (value: unknown) => void}): VNode => h('div', {style: panelStyle}, [
      h('div', {style: {fontSize: '18px', fontWeight: '600'}}, 'The BEST Picker Panel'),
      h('div', {style: {display: 'flex', gap: '8px', flexWrap: 'wrap'}}, [1, 10, 20].map(day =>
        h('button', {
          style: buttonStyle,
          onClick: () => props.onSelect?.(dayjsDate(day)),
        }, `Day ${day}`),
      )),
    ])
    return create('antdwc-date-picker', (element) => {
      element.showNow = false
      element.components = {date: MyDatePanel} as never
    })
  },
}

function dayjsDate(day: number) {
  const value = window.dayjs()
  return value.date(day)
}
