import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { statusLine } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Step 1', subTitle: '00:00', content: 'This is a content.' },
  { title: 'Step 2', content: 'This is a content.', status: 'error' },
  { title: 'Step 3', content: 'This is a content.' },
]
const status = create('div', element => { element.className = 'steps-status'; element.textContent = 'current: 0' })
const normal = create('antdwc-steps', element => { element.type = 'panel'; element.current = 0; element.items = items })
const outlined = create('antdwc-steps', element => {
  element.type = 'panel'
  element.size = 'small'
  element.variant = 'outlined'
  element.current = 0
  element.items = items
})
const sync = current => {
  normal.current = current
  outlined.current = current
  status.textContent = 'current: ' + current
}
normal.addEventListener('antdwc-update-current', event => sync(event.detail))
outlined.addEventListener('antdwc-update-current', event => sync(event.detail))
const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(normal, outlined, status)
return stack`

export const panelStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'panel',
  title: '面板类型',
  description: 'type="panel" 的面板步骤条，normal 与 small + outlined 共用 current。',
  code,
  render: () => {
    const items = [
      {title: 'Step 1', subTitle: '00:00', content: 'This is a content.'},
      {title: 'Step 2', content: 'This is a content.', status: 'error' as const},
      {title: 'Step 3', content: 'This is a content.'},
    ]
    const status = statusLine()
    const normal = create('antdwc-steps', (element) => {
      element.type = 'panel'
      element.current = 0
      element.items = items
    })
    const outlined = create('antdwc-steps', (element) => {
      element.type = 'panel'
      element.size = 'small'
      element.variant = 'outlined'
      element.current = 0
      element.items = items
    })
    const sync = (current: number) => {
      normal.current = current
      outlined.current = current
      status.textContent = `current: ${current}`
    }
    normal.addEventListener('antdwc-update-current', (event) => sync((event as CustomEvent).detail))
    outlined.addEventListener('antdwc-update-current', (event) => sync((event as CustomEvent).detail))
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(normal, outlined, status)
    return stack
  },
}
