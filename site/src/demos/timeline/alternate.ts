import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  { color: 'green', content: 'Solve initial network problems 2015-09-01' },
  {
    icon: '🕐',
    content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  { color: 'red', content: 'Network problems being solved 2015-09-01' },
  { content: 'Create a services site 2015-09-01' },
  { icon: '🕐', content: 'Technical testing 2015-09-01' },
]

const code = `return create('antdwc-timeline', element => {
  element.mode = 'alternate'
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    { color: 'green', content: 'Solve initial network problems 2015-09-01' },
    {
      icon: '🕐',
      content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    },
    { color: 'red', content: 'Network problems being solved 2015-09-01' },
    { content: 'Create a services site 2015-09-01' },
    { icon: '🕐', content: 'Technical testing 2015-09-01' },
  ]
})`

/** Emoji replaces the packaged icon components; items still drive every row. */
export const alternateTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'alternate',
  title: '交替展现',
  description: 'mode="alternate" 把内容轮流放到两侧，图标用 emoji 占位。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.mode = 'alternate'
    element.items = items
  }),
}
