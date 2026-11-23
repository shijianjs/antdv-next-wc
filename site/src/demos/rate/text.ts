import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const tooltips = ['terrible', { placement: 'top' as const, title: 'bad' }, 'normal', 'good', 'wonderful']

const code = `const tooltips = ['terrible', { placement: 'top', title: 'bad' }, 'normal', 'good', 'wonderful']

const label = create('span', element => {
  element.className = 'rate-demo-hint'
})

const rating = create('antdwc-rate', element => {
  element.value = 3
  element.tooltips = tooltips
  const sync = () => {
    const item = tooltips[element.value - 1]
    label.textContent = typeof item === 'object' ? item.title : item ?? ''
  }
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
    sync()
  })
  sync()
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'small'
  element.append(rating, label)
})`

/** `tooltips` supplies both hover text and the selected description below. */
export const textRateDemo: DemoDefinition = {
  component: 'rate',
  slug: 'text',
  title: '文案展示',
  description: 'tooltips 同时驱动悬停提示和下方选中文案。',
  code,
  render: () => {
    const label = create('span', (element) => {
      element.className = 'rate-demo-hint'
    })
    const rating = create('antdwc-rate', (element) => {
      element.value = 3
      element.tooltips = tooltips
      const sync = () => {
        const item = element.value ? tooltips[element.value - 1] : undefined
        label.textContent = typeof item === 'object' ? item.title : item ?? ''
      }
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
        sync()
      })
      sync()
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'small'
      element.append(rating, label)
    })
  },
}
