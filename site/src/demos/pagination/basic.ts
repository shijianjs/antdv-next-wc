import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `const pagination = create('antdwc-pagination', element => {
  element.defaultCurrent = 1
  element.total = 50
})
return pagination`

export const basicPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'basic',
  title: '基础分页',
  description: 'total=50、defaultCurrent=1 的最简分页。',
  code,
  render: () => create('antdwc-pagination', (element) => {
    element.defaultCurrent = 1
    element.total = 50
  }),
}
