import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `const classes = {root: 'pagination-style-root'}
const stylesObject = {
  root: {border: '2px dashed #ccc', padding: '8px'},
  item: {borderRadius: '999px'},
}
const stylesFn = info => info && info.props && info.props.size === 'small'
  ? {root: {border: '2px dashed #ccc', padding: '8px'}, item: {backgroundColor: 'rgba(200, 200, 200, 0.3)', marginInlineEnd: '4px'}}
  : {root: {border: '2px dashed #ccc', padding: '8px'}}
const make = (small, styles) => create('antdwc-pagination', element => {
  element.total = 500
  if (!small) element.showSizeChanger = false
  element.classes = classes
  element.styles = styles
  if (small) element.size = 'small'
})
const wrapper = create('div', element => { element.className = 'pagination-style-stage'; element.append(make(false, stylesObject), make(true, stylesFn)) })
return wrapper`

export const styleClassPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'style-class',
  title: '自定义样式',
  description: '对象 styles 给页码 999px 圆角；函数 styles 按 size=small 换成灰底和右侧间距。classes.root 落在 shadow 内，边框由 styles.root 提供。',
  code,
  render: () => {
    const classes = {root: 'pagination-style-root'}
    const stylesObject = {
      root: {border: '2px dashed #ccc', padding: '8px'},
      item: {borderRadius: '999px'},
    }
    const stylesFn = (info?: {props?: {size?: string}}) =>
      info?.props?.size === 'small'
        ? {root: {border: '2px dashed #ccc', padding: '8px'}, item: {backgroundColor: 'rgba(200, 200, 200, 0.3)', marginInlineEnd: '4px'}}
        : {root: {border: '2px dashed #ccc', padding: '8px'}}
    const make = (small: boolean, styles: object): HTMLElement =>
      create('antdwc-pagination', (element) => {
        element.total = 500
        if (!small) element.showSizeChanger = false
        element.classes = classes
        element.styles = styles
        if (small) element.size = 'small'
      })
    const wrapper = create('div', (element) => {
      element.className = 'pagination-style-stage'
      element.append(make(false, stylesObject), make(true, stylesFn))
    })
    return wrapper
  },
}
