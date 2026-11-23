import type {DemoDefinition} from '../../docs/demo/types'
import {badge, row, stack} from './shared'
import './badge-demo.css'

const statuses = ['success', 'error', 'default', 'processing', 'warning'] as const

const code = `const statuses = ['success', 'error', 'default', 'processing', 'warning']

const badge = (status, text) => create('antdwc-badge', element => {
  element.status = status
  if (text) element.text = text
})

const first = create('div', element => {
  element.className = 'badge-row'
})
statuses.forEach(status => first.append(badge(status)))

const second = create('div', element => {
  element.className = 'badge-status-list'
})
statuses.forEach(status => second.append(badge(status, status[0].toUpperCase() + status.slice(1))))

const wrap = create('div', element => {
  element.className = 'badge-stack'
})
wrap.append(first, second)
return wrap`

function render(): HTMLElement {
  const first = row(statuses.map(status => badge(null, {status})))
  const second = document.createElement('div')
  second.className = 'badge-status-list'
  second.append(...statuses.map(status => badge(null, {status, text: status[0]!.toUpperCase() + status.slice(1)})))
  return stack([first, second])
}

export const statusBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'status',
  title: '状态点',
  description: '`status` 五种语义状态；不传 `text` 时只有圆点，传 `text` 时右边跟文本。',
  code,
  render,
}
