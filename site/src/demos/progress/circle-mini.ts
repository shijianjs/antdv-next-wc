import type {DemoDefinition} from '../../docs/demo/types'
import {progress, row} from './shared'
import './progress-demo.css'

const code = `const progress = props => create('antdwc-progress', element => {
  Object.assign(element, props)
})

const row = create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.align = 'center'
  element.className = 'progress-row'
})
row.append(
  progress({type: 'circle', percent: 30, size: 80}),
  progress({type: 'circle', percent: 70, status: 'exception', size: 80}),
  progress({type: 'circle', percent: 100, size: 80}),
)
return row`

function render(): HTMLElement {
  return row([
    progress({type: 'circle', percent: 30, size: 80}),
    progress({type: 'circle', percent: 70, status: 'exception', size: 80}),
    progress({type: 'circle', percent: 100, size: 80}),
  ])
}

export const circleMiniProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'circle-mini',
  title: '小号进度圈',
  description: '数字型 `size=80` 固定圈直径；三个圈分别覆盖普通、异常和完成态。',
  code,
  render,
}
