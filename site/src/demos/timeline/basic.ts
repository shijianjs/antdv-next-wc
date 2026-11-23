import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const items = [
  { content: 'Create a services site 2015-09-01' },
  { content: 'Solve initial network problems 2015-09-01' },
  { content: 'Technical testing 2015-09-01' },
  { content: 'Network problems being solved 2015-09-01' },
]

const code = `return create('antdwc-timeline', element => {
  element.items = [
    { content: 'Create a services site 2015-09-01' },
    { content: 'Solve initial network problems 2015-09-01' },
    { content: 'Technical testing 2015-09-01' },
    { content: 'Network problems being solved 2015-09-01' },
  ]
})`

/** Items are plain data: strings are enough for the default dot and rail. */
export const basicTimelineDemo: DemoDefinition = {
  component: 'timeline',
  slug: 'basic',
  title: '基本用法',
  description: 'items 只传数据，时间轴点与连接线由组件绘制。',
  code,
  render: () => create('antdwc-timeline', (element) => {
    element.items = items
  }),
}
