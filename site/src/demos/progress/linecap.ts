import type {DemoDefinition} from '../../docs/demo/types'
import {progress, row, stack} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
  element.strokeLinecap = 'butt'
})

const row = create('antdwc-flex', element => {
  element.gap = 'small'
  element.wrap = true
  element.align = 'center'
  element.className = 'progress-row'
})
row.append(
  progress({type: 'circle', percent: 75}),
  progress({type: 'dashboard', percent: 75}),
)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
})
stack.append(progress({percent: 75}), row)
return stack`

function render(): HTMLElement {
  return stack([
    progress({percent: 75, strokeLinecap: 'butt'}),
    row([
      progress({type: 'circle', percent: 75, strokeLinecap: 'butt'}),
      progress({type: 'dashboard', percent: 75, strokeLinecap: 'butt'}),
    ]),
  ])
}

export const linecapProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'linecap',
  title: '进度条端点',
  description: '`strokeLinecap="butt"` 把圆头改成平头；线性、圈形、仪表盘三种形态都应用同一属性。',
  code,
  render,
}
