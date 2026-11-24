import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack, status} from './shared'
import './pagination-demo.css'

const code = `const status = create('div', element => { element.className = 'pagination-status'; element.append('size change: -') })
const make = disabled => create('antdwc-pagination', element => {
  element.defaultCurrent = 3
  element.total = 500
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
  element.showSizeChanger = true
  element.disabled = disabled
})
const first = make(false)
first.addEventListener('antdwc-showSizeChange', event => {
  status.replaceChildren('size change: ' + JSON.stringify(event.detail))
})
const stack = create('div', element => { element.className = 'pagination-stack'; element.append(status, first, make(true)) })
return stack`

export const changerPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'changer',
  title: '改变页大小',
  description: 'showSizeChanger 展开每页条数下拉；第一条把 showSizeChange 参数写到状态行，第二条禁用。',
  code,
  render: () => {
    const line = status('size change: -')
    const make = (disabled: boolean): HTMLElement =>
      create('antdwc-pagination', (element) => {
        element.defaultCurrent = 3
        element.total = 500
        element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
        element.showSizeChanger = true
        element.disabled = disabled
      })
    const first = make(false)
    first.addEventListener('antdwc-showSizeChange', (event) => {
      line.replaceChildren(`size change: ${JSON.stringify((event as CustomEvent).detail)}`)
    })
    return stack([line, first, make(true)])
  },
}
