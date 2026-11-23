import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  { content: 'Solve initial network problems 2015-09-01' },
  { icon: '🕐', color: 'red', content: 'Technical testing 2015-09-01' },
  { content: 'Network problems being solved 2015-09-01' },
]

const code = `return create('antdwc-timeline', element => {
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    { content: 'Solve initial network problems 2015-09-01' },
    { icon: '🕐', color: 'red', content: 'Technical testing 2015-09-01' },
    { content: 'Network problems being solved 2015-09-01' },
  ]
})`

/** A per-item `icon` string replaces the dot; the red ring comes from `color`. */
export const customTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'custom',
  title: '自定义时间轴点',
  description: '第三项用 emoji 图标并指定 color=red。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.items = items
  }),
}
