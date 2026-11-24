import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { statusLine } from './shared'
import './steps-demo.css'

const code = `const withContent = [
  { title: 'Step 1', subTitle: '00:00:05', status: 'finish', content: 'This is a content.' },
  { title: 'Step 2', subTitle: '00:01:02', status: 'process', content: 'This is a content.' },
  { title: 'Step 3', subTitle: 'waiting for longlong time', status: 'wait', content: 'This is a content.' },
]
const basic = [
  { status: 'finish', title: 'Step 1' },
  { status: 'process', title: 'Step 2' },
  { status: 'wait', title: 'Step 3' },
  { status: 'wait', title: 'Step 4' },
]
const disabled = [
  { status: 'finish', title: 'finish 1' },
  { status: 'finish', title: 'finish 2' },
  { status: 'process', title: 'current process' },
  { status: 'wait', title: 'wait', disabled: true },
]
const status = create('div', element => { element.className = 'steps-status'; element.textContent = 'current: 0' })
const all = []
const sync = current => {
  all.forEach(steps => { steps.current = current })
  status.textContent = 'current: ' + current
}
const make = (items, config = {}) => {
  const steps = create('antdwc-steps', element => {
    element.type = 'navigation'
    element.current = 0
    element.items = items
    Object.assign(element, config)
  })
  all.push(steps)
  steps.onChange = sync
  steps.addEventListener('antdwc-update-current', event => sync(event.detail))
  return steps
}
const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(make(withContent, { size: 'small' }), make(basic), make(disabled, { size: 'small' }), status)
return stack`

export const navStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'nav',
  title: '导航步骤',
  description: 'type="navigation" 三种密度；点击/切换会更新 current，最后一项 disabled。',
  code,
  render: () => {
    const withContent = [
      {title: 'Step 1', subTitle: '00:00:05', status: 'finish' as const, content: 'This is a content.'},
      {title: 'Step 2', subTitle: '00:01:02', status: 'process' as const, content: 'This is a content.'},
      {title: 'Step 3', subTitle: 'waiting for longlong time', status: 'wait' as const, content: 'This is a content.'},
    ]
    const basic = [
      {status: 'finish' as const, title: 'Step 1'},
      {status: 'process' as const, title: 'Step 2'},
      {status: 'wait' as const, title: 'Step 3'},
      {status: 'wait' as const, title: 'Step 4'},
    ]
    const disabled = [
      {status: 'finish' as const, title: 'finish 1'},
      {status: 'finish' as const, title: 'finish 2'},
      {status: 'process' as const, title: 'current process'},
      {status: 'wait' as const, title: 'wait', disabled: true},
    ]
    const status = statusLine()
    const all: Array<{current?: number}> = []
    const sync = (current: number) => {
      for (const steps of all) steps.current = current
      status.textContent = `current: ${current}`
    }
    const make = (
      items: Array<Record<string, unknown>>,
      config: {size?: 'small' | 'default'} = {},
    ) => {
      const steps = create('antdwc-steps', (element) => {
        element.type = 'navigation'
        element.current = 0
        element.items = items
        Object.assign(element, config)
      })
      all.push(steps)
      steps.onChange = sync
      steps.addEventListener('antdwc-update-current', (event) => sync((event as CustomEvent).detail))
      return steps
    }
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(make(withContent, {size: 'small'}), make(basic), make(disabled, {size: 'small'}), status)
    return stack
  },
}
