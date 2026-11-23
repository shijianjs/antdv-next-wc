import type {DemoDefinition} from '../../docs/demo/types'
import {progress, row} from './shared'
import './progress-demo.css'

const code = `const day = create('antdwc-progress', element => {
  element.type = 'circle'
  element.percent = 75
  element.format = value => value + ' Days'
})

const done = create('antdwc-progress', element => {
  element.type = 'circle'
  element.percent = 100
  element.format = () => 'Done'
})

const row = create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.align = 'center'
  element.className = 'progress-row'
})
row.append(day, done)
return row`

function render(): HTMLElement {
  return row([
    progress({type: 'circle', percent: 75, format: value => `${value} Days`}),
    progress({type: 'circle', percent: 100, format: () => 'Done'}),
  ])
}

export const formatProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'format',
  title: '自定义文字',
  description: '`format` 函数拿到当前 percent，返回任意文案；两个圈分别展示带单位与纯完成态。',
  code,
  render,
}
