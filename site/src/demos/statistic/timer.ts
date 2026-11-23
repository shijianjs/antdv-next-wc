import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {cell, rowCode, rowOf} from './shared'
import './statistic-demo.css'

const code = `${rowCode}
const deadline = Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 30
const before = Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 30
const tenSecondsLater = Date.now() + 10 * 1000

const timer = (props, className) => create('antdwc-statistic-timer', element => {
  element.type = props.type
  if (props.title) element.title = props.title
  if (props.format) element.format = props.format
  element.value = props.value
  element.className = className
  element.addEventListener('antdwc-change', event => {
    status.textContent = 'change: ' + event.detail
  })
  element.addEventListener('antdwc-finish', () => {
    status.textContent = 'finished!'
  })
  return element
})

const status = create('div', element => {
  element.className = 'statistic-timer-status'
  element.append('change event will be shown here')
})

const countdown = timer({type: 'countdown', value: deadline}, '')
const milliseconds = timer({type: 'countdown', title: 'Milliseconds', value: deadline, format: 'HH:mm:ss:SSS'}, '')
const shortCountdown = timer({type: 'countdown', title: 'Countdown', value: tenSecondsLater}, '')
const countup = timer({type: 'countup', title: 'Countup', value: before}, '')
const dayCountdown = timer({type: 'countdown', title: 'Day Level (Countdown)', value: deadline, format: 'D 天 H 时 m 分 s 秒'}, 'statistic-timer-day')
const dayCountup = timer({type: 'countup', title: 'Day Level (Countup)', value: before, format: 'D 天 H 时 m 分 s 秒'}, 'statistic-timer-day')

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    row(cell(12, countdown), cell(12, milliseconds)),
    row(cell(12, shortCountdown), cell(12, countup)),
    row(cell(24, dayCountdown)),
    row(cell(24, dayCountup)),
    status,
  )
})`

function render(): HTMLElement {
  const deadline = Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 30
  const before = Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 30
  const tenSecondsLater = Date.now() + 10 * 1000
  const status = create('div', (element) => {
    element.className = 'statistic-timer-status'
    element.append('change event will be shown here')
  })

  const timer = (
    props: {type: 'countdown' | 'countup'; title?: string; format?: string; value: number},
    className = '',
  ): HTMLElement => {
    const element = create('antdwc-statistic-timer', (node) => {
      node.type = props.type
      if (props.title) node.title = props.title
      if (props.format) node.format = props.format
      node.value = props.value
      if (className) node.className = className
      node.addEventListener('antdwc-change', (event) => {
        status.textContent = `change: ${String((event as CustomEvent).detail)}`
      })
      node.addEventListener('antdwc-finish', () => {
        status.textContent = 'finished!'
      })
    })
    return element
  }

  const countdown = timer({type: 'countdown', value: deadline})
  const milliseconds = timer(
    {type: 'countdown', title: 'Milliseconds', value: deadline, format: 'HH:mm:ss:SSS'},
  )
  const shortCountdown = timer({type: 'countdown', title: 'Countdown', value: tenSecondsLater})
  const countup = timer({type: 'countup', title: 'Countup', value: before})
  const dayCountdown = timer(
    {type: 'countdown', title: 'Day Level (Countdown)', value: deadline, format: 'D 天 H 时 m 分 s 秒'},
    'statistic-timer-day',
  )
  const dayCountup = timer(
    {type: 'countup', title: 'Day Level (Countup)', value: before, format: 'D 天 H 时 m 分 s 秒'},
    'statistic-timer-day',
  )

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.append(
      rowOf(cell(12, countdown), cell(12, milliseconds)),
      rowOf(cell(12, shortCountdown), cell(12, countup)),
      rowOf(cell(24, dayCountdown)),
      rowOf(cell(24, dayCountup)),
      status,
    )
  })
}

export const timerStatisticDemo: DemoDefinition = {
  component: 'statistic',
  slug: 'timer',
  title: '计时器',
  description: '新增 `antdwc-statistic-timer`：`type` 切 countdown/countup，`format` 支持毫秒与天级模板，`antdwc-change` / `antdwc-finish` 实时回传。',
  code,
  render,
}
