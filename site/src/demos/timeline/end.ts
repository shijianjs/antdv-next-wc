import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  { content: 'Solve initial network problems 2015-09-01' },
  { icon: '🕐', color: 'red', content: 'Technical testing 2015-09-01' },
  { content: 'Network problems being solved 2015-09-01' },
]

const code = `return create('antdwc-timeline', element => {
  element.mode = 'right'
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    { content: 'Solve initial network problems 2015-09-01' },
    { icon: '🕐', color: 'red', content: 'Technical testing 2015-09-01' },
    { content: 'Network problems being solved 2015-09-01' },
  ]
})`

/** `mode="right"` moves the rail to the other side. */
export const endTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'end',
  title: '另一侧时间轴点',
  description: 'mode=right 时时间轴点位于右侧。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.mode = 'right'
    element.items = items
  }),
}
