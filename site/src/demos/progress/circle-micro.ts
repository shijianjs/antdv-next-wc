import type {DemoDefinition} from '../../docs/demo/types'
import {caption, progress, row} from './shared'
import './progress-demo.css'

const code = `const progress = create('antdwc-progress', element => {
  element.type = 'circle'
  element.railColor = '#e6f4ff'
  element.percent = 60
  element.strokeWidth = 20
  element.size = 14
  element.format = number => 'In progress, ' + number + '% complete'
})

const label = document.createElement('span')
label.textContent = 'Code release'

const row = create('antdwc-flex', element => {
  element.align = 'center'
  element.gap = 'small'
  element.className = 'progress-row'
})
row.append(progress, label)
return row`

function render(): HTMLElement {
  return row([
    progress({
      type: 'circle',
      railColor: '#e6f4ff',
      percent: 60,
      strokeWidth: 20,
      size: 14,
      format: number => `In progress, ${number}% complete`,
    }),
    caption('Code release'),
  ])
}

export const circleMicroProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'circle-micro',
  title: '微型进度圈',
  description: '`size=14` 时圈内不显示文字，`format` 生成的文案会进 Tooltip；`format` 是函数 prop，必须用元素属性赋值。',
  code,
  render,
}
