import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack, status} from './shared'
import './pagination-demo.css'

const code = `const status = create('div', element => { element.className = 'pagination-status'; element.append('change: -') })
const make = disabled => create('antdwc-pagination', element => {
  element.defaultCurrent = 2
  element.total = 500
  element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
  element.showQuickJumper = true
  element.disabled = disabled
})
const first = make(false)
first.addEventListener('antdwc-change', event => { status.replaceChildren('change: ' + JSON.stringify(event.detail)) })
const stack = create('div', element => { element.className = 'pagination-stack'; element.append(status, first, make(true)) })
return stack`

export const jumpPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'jump',
  title: '快速跳转',
  description: 'showQuickJumper 展开跳页输入框；第一条把 change 参数写到状态行，第二条禁用。',
  code,
  render: () => {
    const line = status('change: -')
    const make = (disabled: boolean): HTMLElement =>
      create('antdwc-pagination', (element) => {
        element.defaultCurrent = 2
        element.total = 500
        element.styles = {root: {width: '100%', flexWrap: 'wrap', rowGap: '8px'}}
        element.showQuickJumper = true
        element.disabled = disabled
      })
    const first = make(false)
    first.addEventListener('antdwc-change', (event) => {
      line.replaceChildren(`change: ${JSON.stringify((event as CustomEvent).detail)}`)
    })
    return stack([line, first, make(true)])
  },
}
