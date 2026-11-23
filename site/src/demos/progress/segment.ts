import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {progress, row, stack} from './shared'
import './progress-demo.css'

const code = `const tooltip = child => create('antdwc-tooltip', element => {
  element.title = '3 done / 3 in progress / 4 to do'
  element.className = 'progress-tooltip'
  element.append(child)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
  element.append(
    tooltip(create('antdwc-progress', child => {
      child.percent = 60
      child.success = {percent: 30}
    })),
    create('antdwc-flex', row => {
      row.gap = 'small'
      row.wrap = true
      row.align = 'center'
      row.className = 'progress-row'
      row.append(
        tooltip(create('antdwc-progress', child => {
          child.type = 'circle'
          child.percent = 60
          child.success = {percent: 30}
        })),
        tooltip(create('antdwc-progress', child => {
          child.type = 'dashboard'
          child.percent = 60
          child.success = {percent: 30}
        })),
      )
    }),
  )
})`

function render(): HTMLElement {
  const tooltip = (child: HTMLElement) => create('antdwc-tooltip', element => {
    element.title = '3 done / 3 in progress / 4 to do'
    element.className = 'progress-tooltip'
    element.append(child)
  })

  return stack([
    tooltip(progress({percent: 60, success: {percent: 30}})),
    row([
      tooltip(progress({type: 'circle', percent: 60, success: {percent: 30}})),
      tooltip(progress({type: 'dashboard', percent: 60, success: {percent: 30}})),
    ]),
  ])
}

export const segmentProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'segment',
  title: '分段进度',
  description: '`success.percent` 在轨道上切出成功段；外层套 Tooltip，进度本身仍是默认 slot 的真实 trigger。',
  code,
  render,
}
