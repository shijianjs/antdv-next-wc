import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {status} from './shared'
import './pagination-demo.css'

const code = `const status = create('div', element => { element.className = 'pagination-status'; element.append('current: 3') })
const pagination = create('antdwc-pagination', element => {
  element.current = 3
  element.total = 50
})
pagination.addEventListener('antdwc-change', event => {
  const detail = event.detail
  const page = Array.isArray(detail) ? detail[0] : detail
  pagination.current = page
  status.replaceChildren('current: ' + page)
})
const wrapper = create('div', element => { element.className = 'pagination-stack'; element.append(status, pagination) })
return wrapper`

export const controlledPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'controlled',
  title: '受控页码',
  description: 'current=3 由宿主持有；antdwc-change 的 detail 是 [page, pageSize]，写回 current。',
  code,
  render: () => {
    const line = status('current: 3')
    const pagination = create('antdwc-pagination', (element) => {
      element.current = 3
      element.total = 50
    })
    pagination.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail
      const page = Array.isArray(detail) ? detail[0] : detail
      pagination.current = page
      line.replaceChildren(`current: ${page}`)
    })
    const wrapper = create('div', (element) => {
      element.className = 'pagination-stack'
      element.append(line, pagination)
    })
    return wrapper
  },
}
