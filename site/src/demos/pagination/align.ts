import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './pagination-demo.css'

const code = `const stack = create('div', element => { element.className = 'pagination-align-stage' })
for (const align of ['start', 'center', 'end']) {
  stack.append(create('antdwc-pagination', element => {
    element.align = align
    element.defaultCurrent = 1
    element.total = 50
  }))
}
return stack`

export const alignPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'align',
  title: '对齐方式',
  description: 'align=start / center / end 三行对照。',
  code,
  render: () => {
    const wrapper = create('div', (element) => { element.className = 'pagination-align-stage' })
    for (const align of ['start', 'center', 'end'] as const) {
      wrapper.append(create('antdwc-pagination', (element) => {
        element.align = align
        element.defaultCurrent = 1
        element.total = 50
      }))
    }
    return wrapper
  },
}
