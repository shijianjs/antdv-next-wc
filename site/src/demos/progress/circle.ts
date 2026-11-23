import type {DemoDefinition} from '../../docs/demo/types'
import {progress, row} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

const row = children => create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.align = 'center'
  element.className = 'progress-row'
  element.append(...children)
})

return row([
  progress({type: 'circle', percent: 75}),
  progress({type: 'circle', percent: 70, status: 'exception'}),
  progress({type: 'circle', percent: 100}),
])`

function render(): HTMLElement {
  return row([
    progress({type: 'circle', percent: 75}),
    progress({type: 'circle', percent: 70, status: 'exception'}),
    progress({type: 'circle', percent: 100}),
  ])
}

export const circleProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'circle',
  title: '进度圈',
  description: '`type="circle"` 的圈形进度；异常状态与完成态并排，验证 SVG 圈不依赖页面 CSS。',
  code,
  render,
}
