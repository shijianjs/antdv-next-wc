import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './pagination-demo.css'

const code = `const classes = {root: 'pagination-semantic-root', item: 'pagination-semantic-item'}
const styles = {
  root: {background: '#e6f4ff', border: '1px dashed #91caff', borderRadius: '8px', padding: '8px'},
  item: {background: '#f6ffed', border: '1px dashed #b7eb8f', borderRadius: '6px'},
}
return create('antdwc-pagination', element => {
  element.defaultCurrent = 1
  element.total = 50
  element.classes = classes
  element.styles = styles
})`

export const semanticPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / item 两段语义都带 class 与 styles；root 蓝底蓝边，item 绿底绿边。',
  code,
  render: () => {
    const classes = {root: 'pagination-semantic-root', item: 'pagination-semantic-item'}
    const styles = {
      root: {background: '#e6f4ff', border: '1px dashed #91caff', borderRadius: '8px', padding: '8px'},
      item: {background: '#f6ffed', border: '1px dashed #b7eb8f', borderRadius: '6px'},
    }
    return create('antdwc-pagination', (element) => {
      element.defaultCurrent = 1
      element.total = 50
      element.classes = classes
      element.styles = styles
    })
  },
}
