import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './pagination-demo.css'

const code = `const total = value => 'Total ' + value + ' items'
const make = (options) => create('antdwc-pagination', element => {
  element.size = 'small'
  element.total = 50
  if (options.total) element.showTotal = total
  if (options.sizeChanger) element.showSizeChanger = true
  if (options.jump) element.showQuickJumper = true
  if (options.disabled) element.disabled = true
})
const stack = create('div', element => {
  element.className = 'pagination-stack'
  element.append(
    make({}),
    make({sizeChanger: true, jump: true}),
    make({total: true}),
    make({total: true, sizeChanger: true, jump: true, disabled: true}),
  )
})
return stack`

export const miniPaginationDemo: DemoDefinition = {
  component: 'pagination',
  slug: 'mini',
  title: '迷你版',
  description: 'size=small 的四种组合：纯分页、页大小 + 跳页、总条数、全部开启并禁用。',
  code,
  render: () => {
    const total = (value: number): string => `Total ${value} items`
    const make = (options: {total?: boolean; sizeChanger?: boolean; jump?: boolean; disabled?: boolean}): HTMLElement =>
      create('antdwc-pagination', (element) => {
        element.size = 'small'
        element.total = 50
        if (options.total) element.showTotal = total
        if (options.sizeChanger) element.showSizeChanger = true
        if (options.jump) element.showQuickJumper = true
        if (options.disabled) element.disabled = true
      })
    return stack([
      make({}),
      make({sizeChanger: true, jump: true}),
      make({total: true}),
      make({total: true, sizeChanger: true, jump: true, disabled: true}),
    ])
  },
}
