import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `const itemRender = (page, type, originalElement) => {
  if (type === 'prev') return 'Previous'
  if (type === 'next') return 'Next'
  return originalElement
}
return create('antdwc-pagination', element => {
  element.total = 500
  element.showSizeChanger = false
  element.itemRender = itemRender
})`

export const itemRenderPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'itemRender',
  title: '自定义前后页',
  description: 'itemRender 把 prev / next 换成文字，其余页码返回 originalElement。',
  code,
  render: () => {
    const itemRender = (_page: number, type: string, originalElement: any): any => {
      if (type === 'prev') return 'Previous'
      if (type === 'next') return 'Next'
      return originalElement
    }
    return create('antdwc-pagination', (element) => {
      element.total = 500
      element.showSizeChanger = false
      element.itemRender = itemRender
    })
  },
}
