import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Init' },
  { content: 'Start' },
  { content: 'Pending' },
  { content: 'Complete' },
]

const modes = ['start', 'right', 'alternate'] as const

const code = `const items = [
  { content: 'Init' },
  { content: 'Start' },
  { content: 'Pending' },
  { content: 'Complete' },
]

return create('antdwc-flex', element => {
  element.vertical = true
  for (const mode of ['start', 'right', 'alternate']) {
    element.append(
      create('antdwc-timeline', timeline => {
        timeline.mode = mode
        timeline.orientation = 'horizontal'
        timeline.items = items
      }),
      create('antdwc-divider'),
    )
  }
})`

/** Horizontal orientation still honours start / right / alternate mode. */
export const horizontalTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'horizontal',
  title: '水平布局',
  description: '三条水平时间轴对应三种 mode，Divider 分隔。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    for (const mode of modes) {
      element.append(
        create('antdwc-timeline', (timeline) => {
          timeline.mode = mode
          timeline.orientation = 'horizontal'
          timeline.items = items
        }),
        create('antdwc-divider'),
      )
    }
  }),
}
