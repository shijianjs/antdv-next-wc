import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const classes = {root: 'demo-float-button-root', content: 'demo-float-button-content'}
const stylesObject = {root: {border: '1px dashed #d9d9d9', borderRadius: '12px', boxShadow: 'inset 0 0 8px #ccc', padding: '8px'}}
const stylesFn = info => info && info.props && info.props.type === 'primary'
  ? {root: {backgroundColor: '#171717'}, content: {color: '#fff'}}
  : {}
const make = (type, style, icon, tooltip) => create('antdwc-float-button', element => {
  element.type = type
  element.classes = classes
  element.styles = style
  if (icon) element.icon = icon
  if (tooltip) element.tooltip = tooltip
})
const group = create('antdwc-float-button-group', element => {
  element.shape = 'circle'
  element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
  element.append(make('primary', stylesFn, '', 'custom style class'), make('default', stylesObject, '?', ''))
})
const stage = create('div', element => { element.className = 'float-button-group-stage'; element.append(group) })
return stage`

export const styleClassFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'style-class',
  title: '自定义样式',
  description: '对象 styles 给默认按钮虚线边框，函数 styles 按 type=primary 换成深色底白字；classes 落在 shadow 内。',
  code,
  render: () => {
    const classes = {root: 'demo-float-button-root', content: 'demo-float-button-content'}
    const stylesObject = {
      root: {border: '1px dashed #d9d9d9', borderRadius: '12px', boxShadow: 'inset 0 0 8px #ccc', padding: '8px'},
    }
    const stylesFn = (info?: {props?: {type?: string}}) =>
      info?.props?.type === 'primary'
        ? {root: {backgroundColor: '#171717'}, content: {color: '#fff'}}
        : {}
    const make = (type: 'primary' | 'default', style: object, icon: string, tooltip: string): HTMLElement =>
      create('antdwc-float-button', (element) => {
        element.type = type
        element.classes = classes
        element.styles = style
        if (icon) element.icon = icon
        if (tooltip) element.tooltip = tooltip
      })
    const group = create('antdwc-float-button-group', (element) => {
      element.shape = 'circle'
      element.styles = {root: at(24, 24)}
      element.append(make('primary', stylesFn, '', 'custom style class'), make('default', stylesObject, '?', ''))
    })
    return stage([group], 'float-button-group-stage')
  },
}
