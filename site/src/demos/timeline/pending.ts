import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  { content: 'Solve initial network problems 2015-09-01' },
  { content: 'Technical testing 2015-09-01' },
  { loading: true, content: 'Recording...' },
]

const code = `const timeline = create('antdwc-timeline', element => {
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    { content: 'Solve initial network problems 2015-09-01' },
    { content: 'Technical testing 2015-09-01' },
    { loading: true, content: 'Recording...' },
  ]
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  const button = create('antdwc-button', action => {
    action.type = 'primary'
    action.append('Toggle Reverse')
    action.addEventListener('click', () => {
      timeline.reverse = !timeline.reverse
    })
  })
  element.append(timeline, button)
})`

/** `loading` is per-item; `reverse` reverses the whole list. */
export const pendingTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'pending',
  title: '等待及排序',
  description: '最后一项 loading，按钮切换 reverse。',
  code,
  render: () => {
    const timeline = create('antdwc-timeline', (element) => {
      element.items = items
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
      const button = create('antdwc-button', (action) => {
        action.type = 'primary'
        action.append('Toggle Reverse')
        action.addEventListener('click', () => {
          timeline.reverse = !timeline.reverse
        })
      })
      element.append(timeline, button)
    })
  },
}
