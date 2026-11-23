import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  { content: 'Solve initial network problems 2015-09-01' },
  { content: 'Technical testing 2015-09-01' },
  { content: 'Network problems being solved 2015-09-01' },
]

const code = `return create('antdwc-timeline', element => {
  element.variant = 'filled'
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    { content: 'Solve initial network problems 2015-09-01' },
    { content: 'Technical testing 2015-09-01' },
    { content: 'Network problems being solved 2015-09-01' },
  ]
})`

/** `variant="filled"` switches the rail/dot treatment without touching items. */
export const variantTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'variant',
  title: '变体样式',
  description: 'variant 是独立属性，与 items 数据正交。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.variant = 'filled'
    element.items = items
  }),
}
