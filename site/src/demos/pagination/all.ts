import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `const showTotal = total => 'Total ' + total + ' items'
return create('antdwc-pagination', element => {
  element.total = 85
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
  element.showSizeChanger = true
  element.showQuickJumper = true
  element.showTotal = showTotal
})`

export const allPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'all',
  title: '全部配置',
  description: 'total=85，同时开启页大小切换、快速跳转与总数展示。',
  code,
  render: () => {
    const showTotal = (total: number): string => `Total ${total} items`
    return create('antdwc-pagination', (element) => {
      element.total = 85
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
      element.showSizeChanger = true
      element.showQuickJumper = true
      element.showTotal = showTotal
    })
  },
}
