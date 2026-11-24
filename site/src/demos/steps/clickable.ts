import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { statusLine } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Step 1', content: 'This is a content.' },
  { title: 'Step 2', content: 'This is a content.' },
  { title: 'Step 3', content: 'This is a content.' },
]
const status = create('div', element => { element.className = 'steps-status'; element.textContent = 'current: 0' })
const horizontal = create('antdwc-steps', element => { element.current = 0; element.items = items })
const vertical = create('antdwc-steps', element => {
  element.current = 0
  element.orientation = 'vertical'
  element.items = items
})
const sync = current => {
  horizontal.current = current
  vertical.current = current
  status.textContent = 'current: ' + current
}
horizontal.addEventListener('antdwc-update-current', event => sync(event.detail))
vertical.addEventListener('antdwc-update-current', event => sync(event.detail))
const stack = create('div', element => { element.className = 'steps-stack' })
stack.append(horizontal, create('antdwc-divider'), vertical, status)
return stack`

export const clickableStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'clickable',
  title: '可点击',
  description: '绑定 current 后步骤可点击；antdwc-update-current 让横竖两组保持同步。',
  code,
  render: () => {
    const items = [
      {title: 'Step 1', content: 'This is a content.'},
      {title: 'Step 2', content: 'This is a content.'},
      {title: 'Step 3', content: 'This is a content.'},
    ]
    const status = statusLine()
    const horizontal = create('antdwc-steps', (element) => {
      element.current = 0
      element.items = items
    })
    const vertical = create('antdwc-steps', (element) => {
      element.current = 0
      element.orientation = 'vertical'
      element.items = items
    })
    const sync = (current: number) => {
      horizontal.current = current
      vertical.current = current
      status.textContent = `current: ${current}`
    }
    horizontal.addEventListener('antdwc-update-current', (event) => sync((event as CustomEvent).detail))
    vertical.addEventListener('antdwc-update-current', (event) => sync((event as CustomEvent).detail))
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    stack.append(horizontal, create('antdwc-divider'), vertical, status)
    return stack
  },
}
