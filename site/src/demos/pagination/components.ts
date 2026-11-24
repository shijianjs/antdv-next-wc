import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `return create('antdwc-pagination', element => {
  element.defaultCurrent = 3
  element.total = 500
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
  element.showSizeChanger = true
  element.components = {sizeChanger: 'antdwc-input-number'}
})`

export const componentsPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'components',
  title: '替换页大小控件',
  description: 'components.sizeChanger 用原生 tag 字符串交给 Vue 渲染成 antdwc-input-number；Vue 组件实例本身无法从 light DOM 传进 prop。',
  code,
  render: () => create('antdwc-pagination', (element) => {
    element.defaultCurrent = 3
    element.total = 500
    element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
    element.showSizeChanger = true
    element.components = {sizeChanger: 'antdwc-input-number'} as never
  }),
}
