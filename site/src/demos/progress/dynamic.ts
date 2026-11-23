import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {caption, progress, stack} from './shared'
import './progress-demo.css'

const code = `let percent = 0

const line = create('antdwc-progress', element => {
  element.percent = percent
  element.type = 'line'
})
const circle = create('antdwc-progress', element => {
  element.percent = percent
  element.type = 'circle'
})

const value = document.createElement('div')
value.className = 'progress-value'

const update = next => {
  percent = Math.max(0, Math.min(100, next))
  line.percent = percent
  circle.percent = percent
  value.textContent = percent + '%'
}

const decline = create('antdwc-button', element => {
  element.append('−')
})
decline.addEventListener('antdwc-click', () => update(percent - 10))

const increase = create('antdwc-button', element => {
  element.append('+')
})
increase.addEventListener('antdwc-click', () => update(percent + 10))

const controls = document.createElement('div')
controls.className = 'progress-controls'
controls.append(decline, increase, value)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.className = 'progress-stack'
})
stack.append(line, circle, controls)
update(0)
return stack`

function render(): HTMLElement {
  let percent = 0
  const line = progress({percent, type: 'line'})
  const circle = progress({percent, type: 'circle'})
  const value = caption('0%')
  value.className = 'progress-value'

  const update = (next: number) => {
    percent = Math.max(0, Math.min(100, next))
    line.percent = percent
    circle.percent = percent
    value.textContent = `${percent}%`
  }

  const decline = create('antdwc-button', element => {
    element.append('−')
  })
  decline.addEventListener('antdwc-click', () => update(percent - 10))
  const increase = create('antdwc-button', element => {
    element.append('+')
  })
  increase.addEventListener('antdwc-click', () => update(percent + 10))

  const controls = document.createElement('div')
  controls.className = 'progress-controls'
  controls.append(decline, increase, value)

  const wrapper = stack([line, circle, controls])
  update(0)
  return wrapper
}

export const dynamicProgressDemo: DemoDefinition = {
  component: 'progress',
  slug: 'dynamic',
  title: '动态进度',
  description: '加减按钮改同一个 `percent`，线性与圈形同时更新；验证属性写回时会重算内部 DOM。',
  code,
  render,
}
