import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { title: '2015-09-01', content: 'Create a services' },
  { title: '2015-09-01 09:12:11', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '2015-09-01 09:12:11', content: 'Network problems being solved' },
]

const code = `const modes = ['start', 'end', 'alternate']

const group = create('antdwc-radio-group', element => {
  element.value = 'start'
  for (const mode of modes) {
    element.append(create('antdwc-radio', radio => {
      radio.value = mode
      radio.append(mode.charAt(0).toUpperCase() + mode.slice(1))
    }))
  }
})

const timeline = create('antdwc-timeline', element => {
  element.items = [
    { title: '2015-09-01', content: 'Create a services' },
    { title: '2015-09-01 09:12:11', content: 'Solve initial network problems' },
    { content: 'Technical testing' },
    { title: '2015-09-01 09:12:11', content: 'Network problems being solved' },
  ]
})

group.addEventListener('antdwc-update-value', event => {
  timeline.mode = event.detail
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.className = 'timeline-demo-toolbar'
  element.append(group, timeline)
})`

/** RadioGroup drives `mode`; the timeline re-renders without rebuilding items. */
export const titleTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'title',
  title: '标题',
  description: 'title 单独展示时间，RadioGroup 切换 start / end / alternate。',
  code,
  render: () => {
    const modes = ['start', 'end', 'alternate'] as const
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'start'
      for (const mode of modes) {
        element.append(create('antdwc-radio', (radio) => {
          radio.value = mode
          radio.append(mode.charAt(0).toUpperCase() + mode.slice(1))
        }))
      }
    })
    const timeline = create('antdwc-timeline', (element) => {
      element.items = items
    })
    group.addEventListener('antdwc-update-value', (event) => {
      timeline.mode = (event as CustomEvent).detail
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
      element.className = 'timeline-demo-toolbar'
      element.append(group, timeline)
    })
  },
}
