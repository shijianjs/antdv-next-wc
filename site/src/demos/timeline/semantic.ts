import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  {
    content: 'Solve initial network problems 2015-09-01',
    styles: { root: { height: '100px' }, rail: { borderStyle: 'dashed' } },
  },
  {
    content: '...for a long time...',
    styles: {
      root: { height: '100px' },
      rail: { borderStyle: 'dashed' },
      content: { opacity: 0.45 },
    },
  },
  { content: 'Technical testing 2015-09-01' },
  { content: 'Network problems being solved 2015-09-01' },
]

const code = `return create('antdwc-timeline', element => {
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    {
      content: 'Solve initial network problems 2015-09-01',
      styles: { root: { height: '100px' }, rail: { borderStyle: 'dashed' } },
    },
    {
      content: '...for a long time...',
      styles: {
        root: { height: '100px' },
        rail: { borderStyle: 'dashed' },
        content: { opacity: 0.45 },
      },
    },
    { content: 'Technical testing 2015-09-01' },
    { content: 'Network problems being solved 2015-09-01' },
  ]
})`

/** Per-item semantic styles let one node stretch or fade without a wrapper class. */
export const semanticTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'semantic',
  title: '语义化结构',
  description: '第二个节点拉高并虚线，第三个节点内容半透明。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.items = items
  }),
}
