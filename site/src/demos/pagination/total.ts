import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './pagination-demo.css'

const code = `const showTotal = total => 'Total ' + total + ' items'
const showRangeTotal = (total, range) => range[0] + '-' + range[1] + ' of ' + total + ' items'
const make = show => create('antdwc-pagination', element => {
  element.total = 85
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
  element.defaultPageSize = 20
  element.defaultCurrent = 1
  element.showTotal = show
})
return create('div', element => { element.className = 'pagination-stack'; element.append(make(showTotal), make(showRangeTotal)) })`

export const totalPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'total',
  title: '总数展示',
  description: 'showTotal 只拿 total，或拿 (total, range) 显示当前区间；每页 20 条、共 85 条。',
  code,
  render: () => {
    const showTotal = (total: number): string => `Total ${total} items`
    const showRangeTotal = (total: number, range: [number, number]): string => `${range[0]}-${range[1]} of ${total} items`
    const make = (show: (total: number, range: [number, number]) => string): HTMLElement =>
      create('antdwc-pagination', (element) => {
        element.total = 85
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
        element.defaultPageSize = 20
        element.defaultCurrent = 1
        element.showTotal = show
      })
    return stack([make(showTotal), make(showRangeTotal)])
  },
}
