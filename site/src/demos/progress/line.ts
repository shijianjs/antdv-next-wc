import type {DemoDefinition} from '../../docs/demo/types'
import {progress, stack} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

const stack = children => create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
  element.append(...children)
})

return stack([
  progress({percent: 30}),
  progress({percent: 50, status: 'active'}),
  progress({percent: 70, status: 'exception'}),
  progress({percent: 100}),
  progress({percent: 50, showInfo: false}),
])`

function render(): HTMLElement {
  return stack([
    progress({percent: 30}),
    progress({percent: 50, status: 'active'}),
    progress({percent: 70, status: 'exception'}),
    progress({percent: 100}),
    progress({percent: 50, showInfo: false}),
  ])
}

export const lineProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'line',
  title: '进度条',
  description: '标准线性进度条，覆盖 `active`、`exception`、100% 与 `showInfo=false` 四种状态。',
  code,
  render,
}
