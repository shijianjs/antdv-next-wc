import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `return create('antdwc-pagination', element => {
  element.defaultCurrent = 6
  element.total = 500
  element.showSizeChanger = false
})`

export const morePaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'more',
  title: '更多分页',
  description: 'total=500、defaultCurrent=6，中间页会折叠成省略号。',
  code,
  render: () => create('antdwc-pagination', (element) => {
    element.defaultCurrent = 6
    element.total = 500
    element.showSizeChanger = false
  }),
}
