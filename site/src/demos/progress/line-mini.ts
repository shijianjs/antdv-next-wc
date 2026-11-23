import type {DemoDefinition} from '../../docs/demo/types'
import {flex, progress} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack progress-narrow'
})

stack.append(
  progress({percent: 30, size: 'small'}),
  progress({percent: 50, size: 'small', status: 'active'}),
  progress({percent: 70, size: 'small', status: 'exception'}),
  progress({percent: 100, size: 'small'}),
)
return stack`

function render(): HTMLElement {
  return flex([
    progress({percent: 30, size: 'small'}),
    progress({percent: 50, size: 'small', status: 'active'}),
    progress({percent: 70, size: 'small', status: 'exception'}),
    progress({percent: 100, size: 'small'}),
  ], {vertical: true, gap: 'small'}, 'progress-stack progress-narrow')
}

export const lineMiniProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'line-mini',
  title: '小型进度条',
  description: '`size="small"` 的窄版进度条，放在 220px 容器里验证宿主宽度与内部轨道一致。',
  code,
  render,
}
